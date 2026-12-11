import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import logotop from "../../assets/img/accounting-top-logo.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  purple: "#010554",
  purpleDark: "#2c2e78",
  purpleLight: "#f1eaff",
  purpleMid: "#e4d7ff",
  page: "#dde1ea",
  white: "#ffffff",
  ink: "#111827",
  text: "#4b5563",
  muted: "#9ca3af",
  line: "#eef0f4",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .gd-page { min-height:100vh; background:${P.page}; padding:0px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .gd-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; display:grid; grid-template-columns:240px minmax(0,1fr) 320px; height:100vh; min-height:0; box-shadow:none; }
  .gd-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .gd-main { background:#f7f7fb; padding:22px 18px 0; overflow-y:auto; }
  .gd-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .gd-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .gd-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .gd-nav:hover, .gd-nav.active { color:${P.purple}; }
  .gd-nav:focus-visible, .gd-btn:focus-visible, .gd-chip:focus-visible { outline:2px solid ${P.purple}; outline-offset:2px; }
  .gd-nav .ico { width:18px; text-align:center; font-size:14px; }

  .gd-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(30,41,59,.12); padding:14px; text-align:center; }

  .gd-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(30,41,59,.08); overflow:hidden; position:relative; }
  .gd-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .gd-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .gd-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .gd-btn:hover { transform:translateY(-1px); }
  .gd-btn.white { background:${P.white}; color:${P.ink}; }
  .gd-btn.purple { background:${P.purple}; color:${P.white}; }
  .gd-btn.purple:hover { background:${P.purpleDark}; }
  .gd-btn.soft { background:${P.purpleMid}; color:${P.purple}; width:100%; padding:11px; }

  .gd-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .gd-avatars { display:flex; align-items:center; }
  .gd-avatars img { width:26px; height:26px; border-radius:50%; border:2px solid #fff; object-fit:cover; margin-left:-6px; }
  .gd-avatars img:first-child { margin-left:0; }
  .gd-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .gd-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(30,41,59,.05); }
  .gd-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .gd-store { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(30,41,59,.1); background:#fff; }

  .gd-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .gd-frame { grid-template-columns:200px minmax(0,1fr); height:auto; }
    .gd-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
    .gd-main, .gd-side { max-height:none; }
  }
  @media (max-width: 720px) {
    .gd-page { padding:12px; }
    .gd-frame { grid-template-columns:1fr; border-radius:20px; }
    .gd-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .gd-contact { display:none; }
    .gd-card { flex-direction:column; align-items:flex-start; }
    .gd-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .gd-btn { transition:none; } }
`;

/* ─── Little pieces ──────────────────────────────────────────────────────── */
const avatar = (n) => `https://i.pravatar.cc/60?img=${n}`;

function Avatars({ ids, onAdd }) {
  return (
    <div className="gd-avatars">
      {ids.map((n) => (
        <img key={n} src={avatar(n)} alt="" />
      ))}
      {onAdd && (
        <button className="gd-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the purple card: stacked ellipses + two "people" */
function ArtPurple() {
  return (
    <div className="gd-art" aria-hidden="true">
      {[
        { l: 6, t: 20, w: 34, h: 70 },
        { l: 36, t: 6, w: 44, h: 90 },
        { l: 190, t: 30, w: 26, h: 56 },
      ].map((e, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: e.l,
            top: e.t,
            width: e.w,
            height: e.h,
            borderRadius: "50%",
            background: "linear-gradient(160deg,#a78bfa,#6d3df0)",
            boxShadow: "0 8px 16px rgba(60,20,160,.35)",
          }}
        />
      ))}
      <span style={{ position: "absolute", left: 82, top: 18, fontSize: 64 }}>
        🧑🏾‍💼
      </span>
      <span style={{ position: "absolute", left: 128, top: 34, fontSize: 64 }}>
        👩🏽‍💻
      </span>
    </div>
  );
}

/* Art for the light card: phone with invoice */
function ArtPhone() {
  return (
    <div className="gd-art" aria-hidden="true" style={{ width: 200 }}>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: -6,
          width: 92,
          height: 150,
          borderRadius: 14,
          background: P.purple,
          padding: "12px 10px",
          color: "#fff",
          boxShadow: "0 12px 24px rgba(100,60,230,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.8 }}>INV-0087</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R11 212
        </div>
        <div
          style={{
            display: "inline-block",
            fontSize: 8,
            fontWeight: 700,
            background: "#dcfce7",
            color: "#16a34a",
            padding: "2px 7px",
            borderRadius: 99,
          }}
        >
          PAID
        </div>
        <div style={{ marginTop: 14, display: "grid", gap: 5 }}>
          {[80, 64, 72].map((w, i) => (
            <span
              key={i}
              style={{
                height: 5,
                width: `${w}%`,
                background: "rgba(255,255,255,.35)",
                borderRadius: 3,
              }}
            />
          ))}
        </div>
      </div>
      <span style={{ position: "absolute", left: 120, top: 40, fontSize: 64 }}>
        🙋🏾‍♀️
      </span>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function SubdomainLandingPage() {
  const navigate = useNavigate();

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "accounting");
    navigate("/register?industry=accounting");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Invoices", onClick: goRegister },
      ],
    },
    {
      title: "Billing",
      items: [
        { icon: "💳", label: "Payments", onClick: goRegister },
        { icon: "🔔", label: "Reminders", onClick: goRegister },
      ],
    },
    {
      title: "Professional",
      items: [
        { icon: "👤", label: "Sign in", onClick: goLogin },
        { icon: "👥", label: "Clients", onClick: goRegister },
        { icon: "📈", label: "VAT reports", onClick: goRegister },
        { icon: "🔒", label: "POPIA & security", onClick: goRegister },
      ],
    },
  ];

  const recent = [
    { name: "Mokoena & Associates", meta: "INV-0087 · R11 212.50" },
    { name: "Khumalo Tax Solutions", meta: "INV-0086 · R4 830.00" },
  ];

  return (
    <>
      <Helmet>
        <title>Accounting Software for SA Practices | GerboAI</title>
        <meta
          name="description"
          content="SARS-compliant invoicing, automated payment reminders, and cash flow dashboards built for African accounting firms. Free plan available — start in 60 seconds."
        />
        <link rel="canonical" href="https://accounting.gerboai.com/" />
        <meta
          property="og:title"
          content="Accounting Software for SA Practices | GerboAI"
        />
        <meta
          property="og:description"
          content="SARS-compliant invoicing and payment automation built for African accounting firms."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://accounting.gerboai.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Accounting Software for SA Practices | GerboAI"
        />
        <meta
          name="twitter:description"
          content="SARS-compliant invoicing and payment automation built for African accounting firms."
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "GerboAI for Accounting Practices",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="gd-page">
        <div className="gd-frame">
          {/* ── Sidebar ── */}
          <aside className="gd-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="gd-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`gd-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="gd-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏽‍💼</div>
              <button
                onClick={goRegister}
                style={{
                  background: "none",
                  border: "none",
                  color: P.purple,
                  font: "600 10px 'Poppins',sans-serif",
                  cursor: "pointer",
                  marginTop: 8,
                }}
              >
                Talk to sales ›
              </button>
            </div>
          </aside>

          {/* ── Main ── */}
          <section className="gd-main" aria-label="Welcome to GerboAI">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginBottom: 14,
              }}
            >
              <div>
                <p style={{ fontSize: 8, color: P.muted, margin: "0 0 2px" }}>
                  PRACTICE DASHBOARD
                </p>
                <h1 style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>
                  Dashboard
                </h1>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 8, color: P.muted, margin: "0 0 4px" }}>
                  QUICK ACTIONS
                </p>
                <div style={{ display: "flex", gap: 10, fontSize: 13 }}>
                  <span>＋</span>
                  <span>🧾</span>
                  <span>💳</span>
                  <span>⏰</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: purple */}
            <div
              className="gd-card"
              style={{ background: P.purple, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI accounting
                </h2>
                <p>
                  Create SARS-compliant invoices, send payment reminders and see
                  your cash flow in one place, built for South African
                  practices.
                </p>
                <button className="gd-btn white" onClick={goRegister}>
                  Start free trial
                </button>
              </div>
              <ArtPurple />
            </div>

            {/* Card 2: light */}
            <div className="gd-card" style={{ background: P.purpleLight }}>
              <div>
                <h2>
                  Invoice in
                  <br />
                  60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Add the client, pick your services, and send the VAT invoice
                  by email, SMS or WhatsApp. Clients pay by EFT or card.
                </p>
                <button className="gd-btn purple" onClick={goRegister}>
                  Create an invoice
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* Card 3: pricing, peeking like the reference */}
            <div
              className="gd-card"
              style={{
                background: P.white,
                marginBottom: 0,
                borderRadius: "12px 12px 0 0",
                alignItems: "flex-start",
              }}
            >
              <div>
                <h2 style={{ marginBottom: 8 }}>
                  Free to start. R115/month when you grow.
                </h2>
                <p style={{ color: P.text, marginBottom: 14 }}>
                  Starter is free forever. Professional adds unlimited invoices
                  and automatic reminders.
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <button className="gd-btn purple" onClick={goRegister}>
                    Start for free
                  </button>
                  <a
                      href="https://play.google.com/store/apps/details?id=com.gerboai.invoice&pcampaignid=web_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Get GerboAI on Google Play"
                    >
                      <img src={google} alt="Get GerboAI on Google Play" />
                    </a>
                </div>
              </div>
            </div>
          </section>

          {/* ── Right panel ── */}
          <aside className="gd-right">
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 12,
                fontSize: 13,
                gridColumn: "1 / -1",
              }}
            >
              <button
                onClick={goLogin}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  font: "500 11px 'Poppins',sans-serif",
                  color: P.text,
                }}
              >
                Sign in
              </button>
              <img
                src={avatar(11)}
                alt=""
                style={{ width: 24, height: 24, borderRadius: "50%" }}
              />
            </div>

            <div>
              <p className="gd-label">OUR CLIENTS</p>
              <Avatars ids={[1, 2, 3, 4, 5, 6, 7]} />

              <p className="gd-label">ADD QUICK INVOICE</p>
              <div className="gd-input">
                <input placeholder="Client name" aria-label="Client name" />
                <button
                  onClick={goRegister}
                  aria-label="Create invoice"
                  style={{
                    background: "none",
                    border: "none",
                    color: P.purple,
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                >
                  ➤
                </button>
              </div>

              <p className="gd-label">CLIENT FEEDBACK</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 44 }}>🧑🏾‍💼</span>
                <p
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    lineHeight: 1.35,
                    margin: 0,
                  }}
                >
                  "Debtor days went from 45 to 18."
                  <span
                    style={{
                      display: "block",
                      fontSize: 9,
                      fontWeight: 400,
                      color: P.muted,
                      marginTop: 4,
                    }}
                  >
                    Thabo Mokoena, CA(SA)
                  </span>
                </p>
              </div>
            </div>

            <div>
              <p className="gd-label">TEAM MEMBERS</p>
              <Avatars ids={[12, 13, 14, 15, 16, 17]} onAdd={goRegister} />

              <button
                className="gd-btn soft"
                style={{ marginTop: 16 }}
                onClick={goRegister}
              >
                + Add new invoice
              </button>

              <p className="gd-label">MY FRIENDS</p>
              <Avatars ids={[20, 21, 22]} onAdd={goRegister} />

              <p
                style={{ fontSize: 13, fontWeight: 600, margin: "22px 0 10px" }}
              >
                Recent invoices
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                {recent.map((r) => (
                  <div className="gd-store" key={r.name}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: P.purple,
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                      }}
                    >
                      🧾
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 10.5,
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {r.name}
                      </div>
                      <div style={{ fontSize: 8.5, color: P.muted }}>
                        {r.meta}
                      </div>
                    </div>
                    <button
                      className="gd-btn purple"
                      style={{ padding: "6px 10px", fontSize: 9 }}
                      onClick={goRegister}
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
