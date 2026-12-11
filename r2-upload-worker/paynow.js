// worker/paynow.js — Paynow (Zimbabwe) handlers for your Cloudflare Worker.
// Replaces the old PayFast flow (/payfast-itn).
//
// WHY THIS LIVES ON THE SERVER: Paynow requires every request to be signed with the merchant's
// Integration Key. That key must never ship inside the mobile app, so the app only ever calls
// these three endpoints:
//
//   POST /paynow/initiate   { invoiceId }  -> { browserUrl, reference }   (customer taps "Pay")
//   POST /paynow/result                    <- Paynow server-to-server status update (resulturl)
//   GET  /paynow/status?invoiceId=...      -> { status: "paid" | "pending" | "cancelled" | ... }
//
// Wire them into your router, e.g.:
//   import { handlePaynowInitiate, handlePaynowResult, handlePaynowStatus } from "./paynow.js";
//   if (url.pathname === "/paynow/initiate" && request.method === "POST") return handlePaynowInitiate(request, env);
//   if (url.pathname === "/paynow/result"   && request.method === "POST") return handlePaynowResult(request, env);
//   if (url.pathname === "/paynow/status"   && request.method === "GET")  return handlePaynowStatus(request, env);
//
// Env vars: PUBLIC_WORKER_URL  e.g. https://r2-upload-worker.v8-auto.workers.dev
//           APP_URL            e.g. https://solidflo.co.za
//
// ── ADAPT THESE THREE HELPERS ────────────────────────────────────────────────────────────────
// I could not see your worker source, so these are the only places that depend on how your
// worker already talks to Firestore and decrypts credentials (your /payfast-itn and
// /save-gateway-credentials handlers already do both — reuse those helpers here).
async function fsGet(env, path) { throw new Error("TODO: return document data at `path`, or null if missing"); }
async function fsSet(env, path, data) { throw new Error("TODO: merge-write `data` into document at `path`"); }
async function decryptSecret(env, stored) { throw new Error("TODO: AES-decrypt a value written by /save-gateway-credentials"); }
// ─────────────────────────────────────────────────────────────────────────────────────────────

const PAYNOW_INITIATE_URL = "https://www.paynow.co.zw/interface/initiatetransaction";
const PAID_STATUSES = ["paid", "awaiting delivery", "delivered"];

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
  });

// Hash = SHA-512 (UPPERCASE hex) of every value in the message, in order, with no separators,
// followed by the Integration Key. Values must be raw (URL-decoded). The official SDKs
// lower-case the key (it is a GUID), so we do too.
export async function paynowHash(values, integrationKey) {
  const text = values.join("") + String(integrationKey).trim().toLowerCase();
  const digest = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

// Parse a Paynow "key=value&key=value" message. Keys are lower-cased (older docs show "Status=Ok").
// URLSearchParams URL-decodes values for us and keeps their original order.
function parseMessage(text) {
  const entries = [...new URLSearchParams(text).entries()].map(([k, v]) => [k.toLowerCase(), v]);
  return { entries, map: Object.fromEntries(entries) };
}

async function verifyMessage({ entries, map }, integrationKey) {
  if (!map.hash) return false;
  const values = entries.filter(([k]) => k !== "hash").map(([, v]) => v);
  const expected = await paynowHash(values, integrationKey);
  return expected === String(map.hash).toUpperCase();
}

async function loadInvoice(env, invoiceId) {
  const link = await fsGet(env, `invoice_links/${invoiceId}`);
  if (!link?.userId) return null;
  const col = link.collectionName || "invoices";
  const invoice = await fsGet(env, `users/${link.userId}/${col}/${invoiceId}`);
  if (!invoice) return null;
  return { userId: link.userId, col, invoice };
}

async function loadPaynowCreds(env, userId) {
  const gateways = await fsGet(env, `users/${userId}/settings/paymentGateways`);
  const pn = gateways?.paynow;
  if (!pn?.enabled || !pn.integration_id || !pn.integration_key) return null;
  return {
    id: String(pn.integration_id).trim(),
    key: await decryptSecret(env, pn.integration_key),
    authEmail: pn.merchant_email ? String(pn.merchant_email).trim() : "", // needed in Paynow TEST mode
  };
}

// ── POST /paynow/initiate ────────────────────────────────────────────────────────────────────
export async function handlePaynowInitiate(request, env) {
  try {
    const { invoiceId } = await request.json();
    if (!invoiceId) return json({ error: "invoiceId is required" }, 400);

    const found = await loadInvoice(env, String(invoiceId));
    if (!found) return json({ error: "Invoice not found" }, 404);
    const { userId, col, invoice } = found;
    if (invoice.status === "paid") return json({ error: "Invoice is already paid" }, 409);

    const creds = await loadPaynowCreds(env, userId);
    if (!creds) return json({ error: "Online payments are not set up for this business" }, 400);

    // Amount ALWAYS comes from the server-side invoice, never from the client.
    const due = Number(invoice.totals?.due ?? invoice.totals?.total ?? 0);
    if (!(due > 0)) return json({ error: "Nothing to pay on this invoice" }, 400);
    const amount = due.toFixed(2);

    // Unique per attempt (Paynow wants a unique reference); invoiceId is recoverable from the record.
    const reference = `${invoiceId}-${Date.now().toString(36)}`;
    const returnUrl = `${env.APP_URL}/pay/${invoiceId}/return`;
    const resultUrl = `${env.PUBLIC_WORKER_URL}/paynow/result`;
    const info = `Invoice ${invoice.jobCardNumber || invoiceId}`.slice(0, 120);

    // ORDER MATTERS: the hash is built from values in exactly the order they are posted.
    const fields = [
      ["id", creds.id],
      ["reference", reference],
      ["amount", amount],
      ["additionalinfo", info],
      ["returnurl", returnUrl],
      ["resulturl", resultUrl],
    ];
    // authemail: in Paynow TEST mode it MUST be the merchant's own login email; in live mode it is
    // optional (pre-fills the customer's email).
    const authEmail = creds.authEmail || invoice.customer?.email || "";
    if (authEmail) fields.push(["authemail", authEmail]);
    fields.push(["status", "Message"]);

    const hash = await paynowHash(fields.map(([, v]) => v), creds.key);
    const body = new URLSearchParams([...fields, ["hash", hash]]);

    const res = await fetch(PAYNOW_INITIATE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    const msg = parseMessage(await res.text());

    if (msg.map.status?.toLowerCase() !== "ok") {
      console.error("Paynow initiate failed:", msg.map.error || msg.map.status);
      return json({ error: msg.map.error || "Paynow rejected the request" }, 502);
    }
    // Paynow says: verify the hash BEFORE redirecting the customer.
    if (!(await verifyMessage(msg, creds.key))) {
      console.error("Paynow initiate: response hash mismatch");
      return json({ error: "Could not verify Paynow response" }, 502);
    }

    await fsSet(env, `paynow_transactions/${reference}`, {
      reference, invoiceId: String(invoiceId), userId, collectionName: col,
      amount, pollUrl: msg.map.pollurl, status: "created", createdAt: new Date().toISOString(),
    });
    await fsSet(env, `paynow_latest/${invoiceId}`, { reference }); // lets /paynow/status find the newest attempt

    return json({ browserUrl: msg.map.browserurl, reference });
  } catch (e) {
    console.error("paynow initiate error:", e);
    return json({ error: "Server error" }, 500);
  }
}

// Polls Paynow (empty POST to the stored pollurl) and, if paid, marks the invoice paid. Idempotent.
async function reconcile(env, tx) {
  const creds = await loadPaynowCreds(env, tx.userId);
  if (!creds) throw new Error("Paynow credentials missing");

  const res = await fetch(tx.pollUrl, { method: "POST" });
  const msg = parseMessage(await res.text());
  if (!(await verifyMessage(msg, creds.key))) throw new Error("Poll response hash mismatch");

  const status = String(msg.map.status || "").toLowerCase();
  const sameRef = msg.map.reference === tx.reference;
  const sameAmount = Number(msg.map.amount).toFixed(2) === Number(tx.amount).toFixed(2);

  await fsSet(env, `paynow_transactions/${tx.reference}`, {
    status, paynowReference: msg.map.paynowreference || "", updatedAt: new Date().toISOString(),
  });

  if (PAID_STATUSES.includes(status) && sameRef && sameAmount) {
    const invPath = `users/${tx.userId}/${tx.collectionName}/${tx.invoiceId}`;
    const inv = await fsGet(env, invPath);
    if (inv && inv.status !== "paid") {
      await fsSet(env, invPath, {
        status: "paid",
        paidAt: new Date().toISOString(),
        paymentMethod: "paynow",
        paynowReference: msg.map.paynowreference || "",
        totals: { ...(inv.totals || {}), paid: Number(tx.amount) + Number(inv.totals?.paid || 0), due: 0 },
      });
    }
    return "paid";
  }
  return status; // created | sent | cancelled | disputed | refunded ...
}

// ── POST /paynow/result  (called by Paynow's servers) ────────────────────────────────────────
export async function handlePaynowResult(request, env) {
  try {
    const msg = parseMessage(await request.text());
    const tx = msg.map.reference ? await fsGet(env, `paynow_transactions/${msg.map.reference}`) : null;
    if (!tx) return new Response("unknown reference", { status: 404 });

    const creds = await loadPaynowCreds(env, tx.userId);
    if (!creds || !(await verifyMessage(msg, creds.key))) {
      return new Response("invalid hash", { status: 400 }); // never trust an unsigned update
    }
    // Don't trust the posted body for money decisions: confirm by polling the pollurl WE stored.
    await reconcile(env, tx);
    return new Response("ok", { status: 200 });
  } catch (e) {
    console.error("paynow result error:", e);
    return new Response("error", { status: 500 }); // Paynow retries up to 10 times on HTTP errors
  }
}

// ── GET /paynow/status?invoiceId=...  (app calls this when the customer returns) ──────────────
export async function handlePaynowStatus(request, env) {
  try {
    const invoiceId = new URL(request.url).searchParams.get("invoiceId");
    if (!invoiceId) return json({ error: "invoiceId is required" }, 400);
    const latest = await fsGet(env, `paynow_latest/${invoiceId}`);
    const tx = latest?.reference ? await fsGet(env, `paynow_transactions/${latest.reference}`) : null;
    if (!tx) return json({ status: "unknown" });
    return json({ status: await reconcile(env, tx) });
  } catch (e) {
    console.error("paynow status error:", e);
    return json({ status: "unknown" });
  }
}
