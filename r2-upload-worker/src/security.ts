// worker/src/security.ts
// Shared auth + input-hardening helpers for the Solidflo worker.

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// ── base64url ───────────────────────────────────────────────────────────────
export function b64urlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=');
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
export function bytesToB64url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export const strToB64url = (s: string) => bytesToB64url(new TextEncoder().encode(s));

// ── Firebase ID-token verification ──────────────────────────────────────────
// BUG FIXED: the old code did JSON.parse(atob(token.split('.')[1])) and trusted
// `user_id` without checking the signature — anyone could mint a token for any
// uid and read/write that user's R2 folder, Firestore docs and payment
// credentials. Also atob() throws on base64url ('-'/'_') payloads.
const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let jwksCache: { keys: any[]; exp: number } | null = null;

async function getJwks(): Promise<any[]> {
  if (jwksCache && jwksCache.exp > Date.now()) return jwksCache.keys;
  const res = await fetch(JWKS_URL, { cf: { cacheTtl: 3600, cacheEverything: true } } as any);
  if (!res.ok) throw new HttpError(503, 'Auth keys unavailable');
  const { keys } = (await res.json()) as { keys: any[] };
  jwksCache = { keys, exp: Date.now() + 60 * 60 * 1000 };
  return keys;
}

export interface VerifiedUser {
  uid: string;
  email?: string;
  claims: Record<string, any>;
}

export async function verifyFirebaseIdToken(token: string, projectId: string): Promise<VerifiedUser> {
  const parts = token.split('.');
  if (parts.length !== 3) throw new HttpError(401, 'Malformed token');
  let header: any, payload: any;
  try {
    header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
    payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  } catch {
    throw new HttpError(401, 'Malformed token');
  }
  if (header.alg !== 'RS256' || !header.kid) throw new HttpError(401, 'Bad token header');

  const jwk = (await getJwks()).find((k) => k.kid === header.kid);
  if (!jwk) throw new HttpError(401, 'Unknown signing key');

  const key = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify'],
  );
  const ok = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    b64urlToBytes(parts[2]),
    new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
  );
  if (!ok) throw new HttpError(401, 'Invalid token signature');

  const now = Math.floor(Date.now() / 1000);
  if (payload.aud !== projectId) throw new HttpError(401, 'Wrong audience');
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) throw new HttpError(401, 'Wrong issuer');
  if (typeof payload.exp !== 'number' || payload.exp <= now) throw new HttpError(401, 'Token expired');
  if (typeof payload.iat !== 'number' || payload.iat > now + 300) throw new HttpError(401, 'Bad iat');
  if (!payload.sub || typeof payload.sub !== 'string') throw new HttpError(401, 'No subject');

  return { uid: payload.sub, email: payload.email, claims: payload };
}

export async function requireUser(request: Request, projectId: string): Promise<VerifiedUser> {
  const h = request.headers.get('Authorization');
  if (!h?.startsWith('Bearer ')) throw new HttpError(401, 'Unauthorized');
  return verifyFirebaseIdToken(h.slice(7).trim(), projectId);
}

// ── HTML escaping for Puppeteer templates ───────────────────────────────────
// BUG FIXED: user-controlled strings (customerName, notes, …) were interpolated
// raw into HTML rendered by a headless browser → script/HTML injection and
// SSRF (<img src="http://internal">). Escaping every string leaf up-front means
// the existing templates stay untouched.
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}
export function deepEscape<T>(v: T): T {
  if (typeof v === 'string') return escapeHtml(v) as any;
  if (Array.isArray(v)) return v.map(deepEscape) as any;
  if (v && typeof v === 'object') {
    const out: Record<string, any> = {};
    for (const [k, val] of Object.entries(v)) out[k] = deepEscape(val);
    return out as any;
  }
  return v;
}
/** Logo URLs must be https (no data:, javascript:, file:, http://internal). */
export function safeHttpsUrl(u: unknown): string {
  try {
    const url = new URL(String(u));
    return url.protocol === 'https:' ? url.toString() : '';
  } catch {
    return '';
  }
}

// ── misc validators ─────────────────────────────────────────────────────────
export function timingSafeEqual(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a), eb = new TextEncoder().encode(b);
  if (ea.length !== eb.length) return false;
  let r = 0;
  for (let i = 0; i < ea.length; i++) r |= ea[i] ^ eb[i];
  return r === 0;
}

export interface ChatMessage { role: 'user' | 'assistant'; content: string }
/** Clients may NOT inject role:"system" (that would override the server prompt). */
export function sanitizeMessages(raw: unknown, maxMessages = 10, maxChars = 4000): ChatMessage[] {
  if (!Array.isArray(raw) || raw.length === 0) throw new HttpError(400, 'messages array required');
  return raw
    .slice(-maxMessages)
    .filter((m: any) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m: any) => ({ role: m.role, content: m.content.slice(0, maxChars) }));
}

/** Strip prompt-structure characters from user-supplied context before it enters a system prompt. */
export const cleanForPrompt = (s: unknown, max = 80) =>
  String(s ?? '').replace(/[\r\n\[\]]/g, ' ').slice(0, max).trim();

/** LLMs wrap JSON in prose/fences; pull out the first balanced {...}. */
export function extractJson(text: string): any {
  const cleaned = text.replace(/```json|```/g, '').trim();
  try { return JSON.parse(cleaned); } catch { /* fall through */ }
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
  throw new HttpError(422, 'Could not understand that description — try rephrasing.');
}
