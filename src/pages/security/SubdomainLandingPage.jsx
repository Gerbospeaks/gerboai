import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import { useSubdomain } from "../../hooks/useSubdomain";
import { getIndustryConfig } from "../../config/industryConfig";
import logotop from "../../assets/img/security-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#2F4A6B", // steel blue
  accentDark: "#1F334D",
  accentLight: "#EBF1F7",
  accentMid: "#CFDCEA",
  page: "#dee4eb",
  main: "#f7f9fb",
  white: "#ffffff",
  ink: "#0A1628",
  text: "#475569",
  muted: "#8593A6",
  line: "#e7ecf2",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .sg-page { min-height:100vh; background:${P.page}; padding:0; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .sg-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; overflow:clip; display:grid; grid-template-columns:220px minmax(0,1fr) 290px; grid-template-rows:minmax(0,1fr); height:min(760px, calc(100vh - 80px)); min-height:620px; box-shadow:0 20px 60px rgba(10,22,40,.14); }
  .sg-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .sg-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .sg-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .sg-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .sg-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .sg-nav:hover, .sg-nav.active { color:${P.accent}; }
  .sg-nav:focus-visible, .sg-btn:focus-visible, .sg-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .sg-nav .ico { width:18px; text-align:center; font-size:14px; }

  .sg-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(10,22,40,.12); padding:14px; text-align:center; }

  .sg-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(10,22,40,.08); overflow:hidden; position:relative; }
  .sg-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .sg-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .sg-section { background:${P.white}; border-radius:12px; padding:24px; margin-bottom:14px; box-shadow:0 2px 8px rgba(10,22,40,.08); scroll-margin-top:12px; }
  .sg-section h2 { font-size:1.2rem; font-weight:500; margin:0 0 16px; }
  .sg-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
  .sg-tile { border:1px solid ${P.line}; border-radius:10px; padding:14px; display:flex; flex-direction:column; }
  .sg-tile h3 { font-size:12px; font-weight:600; margin:0 0 4px; }
  .sg-tile p, .sg-tile li { font-size:10.5px; line-height:1.6; color:${P.text}; margin:0; }
  .sg-tile ul { padding-left:16px; margin:10px 0 14px; flex:1; }
  .sg-faq { border-top:1px solid ${P.line}; padding:11px 0; font-size:11.5px; }
  .sg-faq summary { cursor:pointer; font-weight:600; }
  .sg-faq p { color:${P.text}; line-height:1.7; margin:8px 0 0; }

  .sg-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .sg-btn:hover { transform:translateY(-1px); }
  .sg-btn.white { background:${P.white}; color:${P.ink}; }
  .sg-btn.accent { background:${P.accent}; color:${P.white}; }
  .sg-btn.accent:hover { background:${P.accentDark}; }
  .sg-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .sg-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .sg-avatars { display:flex; align-items:center; }
  .sg-avatar { width:26px; height:26px; border-radius:50%; border:2px solid #fff; background:${P.accentMid}; color:${P.accentDark}; font-size:8.5px; font-weight:600; display:grid; place-items:center; margin-left:-6px; }
  .sg-avatar:first-child { margin-left:0; }
  .sg-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .sg-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(10,22,40,.05); }
  .sg-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .sg-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(10,22,40,.1); background:#fff; }

  .sg-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .sg-frame { grid-template-columns:200px minmax(0,1fr); grid-template-rows:none; height:auto; }
    .sg-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
  }
  @media (max-width: 720px) {
    .sg-page { padding:12px; }
    .sg-frame { grid-template-columns:minmax(0,1fr); border-radius:20px; }
    .sg-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .sg-contact { display:none; }
    .sg-side { flex-direction:row; flex-wrap:wrap; gap:6px; }
    .sg-side > img { flex-basis:100%; object-fit:contain; object-position:left; }
    .sg-side > div:not(.sg-contact) { display:contents; }
    .sg-group { display:none; }
    .sg-nav { width:auto; gap:6px; padding:6px 10px; border:1px solid ${P.line}; border-radius:99px; }
    .sg-card { flex-direction:column; align-items:flex-start; }
    .sg-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .sg-btn { transition:none; } }
`;

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Avatars({ initials, onAdd }) {
  return (
    <div className="sg-avatars">
      {initials.map((n) => (
        <span key={n} className="sg-avatar" aria-hidden="true">
          {n}
        </span>
      ))}
      {onAdd && (
        <button className="sg-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the steel card: shield, camera, vehicle + officer */
function ArtSecurity() {
  const item = (emoji, left, top, size) => (
    <span style={{ position: "absolute", left, top, fontSize: size }}>
      {emoji}
    </span>
  );
  return (
    <div className="sg-art" aria-hidden="true">
      {item("🛡️", 0, 40, 50)}
      {item("👮🏽", 72, 16, 64)}
      {item("🚓", 150, 48, 52)}
      {item("📹", 188, 8, 30)}
    </div>
  );
}

/* Art for the light card: phone with contract invoice */
function ArtPhone() {
  return (
    <div className="sg-art" aria-hidden="true" style={{ width: 200 }}>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: -6,
          width: 92,
          height: 150,
          borderRadius: 14,
          background: P.accent,
          padding: "12px 10px",
          color: "#fff",
          boxShadow: "0 12px 24px rgba(31,51,77,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>INV-0117 · Guarding</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R14 835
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
          {[80, 64, 72].map((w) => (
            <span
              key={w}
              style={{
                height: 5,
                width: `${w}%`,
                background: "rgba(255,255,255,.4)",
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
  const { subdomain } = useSubdomain();
  const config = getIndustryConfig(subdomain);

  const features = config.features || [];
  const pricing = config.pricing || [];
  const faqs = config.faqs || [];
  const testimonials = config.testimonials || [];
  const feedback = testimonials[0];

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "security");
    navigate("/register?industry=security");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Contract invoices", onClick: goRegister },
        { icon: "🚓", label: "Call-outs", onClick: goRegister },
      ],
    },
    {
      title: "Explore",
      items: [
        {
          icon: "✨",
          label: "Features",
          onClick: () => scrollToId("features"),
        },
        { icon: "💳", label: "Pricing", onClick: () => scrollToId("pricing") },
        ...(testimonials.length
          ? [
              {
                icon: "💬",
                label: "Testimonials",
                onClick: () => scrollToId("testimonials"),
              },
            ]
          : []),
        { icon: "❓", label: "FAQ", onClick: () => scrollToId("faq") },
      ],
    },
    {
      title: "Professional",
      items: [{ icon: "👤", label: "Sign in", onClick: goLogin }],
    },
  ];

  const recent = [
    { name: "Monthly guarding contract", meta: "INV-0117 · R14 835.00" },
    { name: "Armed response retainer", meta: "INV-0116 · R3 220.00" },
  ];

  const title =
    "Invoicing Software for Security & Guarding Companies | GerboAI";
  const description =
    "Create contract invoices and bill call-outs. Built for African security and guarding companies. Free plan available.";
  const url = "https://security.gerboai.com/";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:site_name" content="GerboAI" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${url}og-image.jpg`} />
        <meta property="og:locale" content="en_ZA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${url}og-image.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "GerboAI for Security",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="sg-page">
        <div className="sg-frame">
          {/* ── Sidebar ── */}
          <aside className="sg-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="sg-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`sg-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="sg-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>👮🏽</div>
              <button
                onClick={goRegister}
                style={{
                  background: "none",
                  border: "none",
                  color: P.accent,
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
          <section className="sg-main" aria-label="Welcome to GerboAI">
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
                  SECURITY DASHBOARD
                </p>
                <h1 style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>
                  Dashboard
                </h1>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 8, color: P.muted, margin: "0 0 4px" }}>
                  QUICK ACTIONS
                </p>
                <div
                  style={{ display: "flex", gap: 10, fontSize: 13 }}
                  aria-hidden="true"
                >
                  <span>＋</span>
                  <span>🧾</span>
                  <span>🛡️</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: steel */}
            <div
              className="sg-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for security
                </h2>
                <p>
                  Invoice your contracts, track call-outs and get paid faster.
                  Built for African security and guarding companies.
                </p>
                <button className="sg-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtSecurity />
            </div>

            {/* Card 2: light */}
            <div className="sg-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Invoice a contract
                  <br />
                  in under 60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Add guarding shifts, monitoring and patrol visits on one
                  VAT-compliant invoice.
                </p>
                <button className="sg-btn accent" onClick={goRegister}>
                  Create an invoice
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* Features */}
            <div className="sg-section" id="features">
              <h2>Everything your security company needs</h2>
              <div className="sg-grid">
                {features.map((f) => (
                  <div className="sg-tile" key={f.title}>
                    <span style={{ fontSize: 20, marginBottom: 8 }}>
                      {f.icon}
                    </span>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="sg-section" id="pricing">
              <h2>Simple, honest pricing</h2>
              <div className="sg-grid">
                {pricing.map((plan) => (
                  <div
                    className="sg-tile"
                    key={plan.name}
                    style={
                      plan.highlight
                        ? { background: P.accentLight, borderColor: P.accent }
                        : undefined
                    }
                  >
                    <h3>{plan.name}</h3>
                    <div style={{ fontSize: 22, fontWeight: 600 }}>
                      {plan.price}
                      <span style={{ fontSize: 10, color: P.muted }}>
                        {" "}
                        {plan.period}
                      </span>
                    </div>
                    <p>{plan.desc}</p>
                    <ul>
                      {plan.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <button
                      className={`sg-btn ${plan.highlight ? "accent" : "soft"}`}
                      onClick={goRegister}
                    >
                      {plan.cta}
                    </button>
                  </div>
                ))}
              </div>
              <a
                      href="https://play.google.com/store/apps/details?id=com.gerboai.invoice&pcampaignid=web_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Get GerboAI on Google Play"
                    >
                      <img src={google} alt="Get GerboAI on Google Play" />
                    </a>
            </div>

            {/* Testimonials */}
            {testimonials.length > 0 && (
              <div className="sg-section" id="testimonials">
                <h2>What security companies say</h2>
                <div className="sg-grid">
                  {testimonials.map((t) => (
                    <div className="sg-tile" key={t.name}>
                      <p style={{ flex: 1 }}>"{t.quote}"</p>
                      <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="sg-section" id="faq">
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <details className="sg-faq" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>

            <p
              style={{
                fontSize: 9,
                color: P.muted,
                textAlign: "center",
                paddingBottom: 14,
              }}
            >
              © {new Date().getFullYear()} GerboAI. All rights reserved. Proudly
              African.
            </p>
          </section>

          {/* ── Right panel ── */}
          <aside className="sg-right">
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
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
            </div>

            <div>
              <p className="sg-label">YOUR CLIENTS</p>
              <Avatars initials={["TM", "AK", "SN", "JP", "LD", "RB"]} />

              <p className="sg-label">ADD QUICK INVOICE</p>
              <div className="sg-input">
                <input placeholder="Client name" aria-label="Client name" />
                <button
                  onClick={goRegister}
                  aria-label="Create invoice"
                  style={{
                    background: "none",
                    border: "none",
                    color: P.accent,
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                >
                  ➤
                </button>
              </div>

              {feedback && (
                <>
                  <p className="sg-label">CLIENT FEEDBACK</p>
                  <p
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      lineHeight: 1.35,
                      margin: 0,
                    }}
                  >
                    "{feedback.quote}"
                    <span
                      style={{
                        display: "block",
                        fontSize: 9,
                        fontWeight: 400,
                        color: P.muted,
                        marginTop: 4,
                      }}
                    >
                      {feedback.name}, {feedback.role}
                    </span>
                  </p>
                </>
              )}
            </div>

            <div>
              <p className="sg-label">OPERATIONS TEAM</p>
              <Avatars initials={["MK", "DS", "NV", "CJ"]} onAdd={goRegister} />

              <button
                className="sg-btn soft"
                style={{ marginTop: 16 }}
                onClick={goRegister}
              >
                + Add new invoice
              </button>

              <p
                style={{ fontSize: 13, fontWeight: 600, margin: "22px 0 10px" }}
              >
                Sample invoices
              </p>
              <div
                style={{
                  display: "grid",
                  gap: 10,
                  gridTemplateColumns: "minmax(0,1fr)",
                }}
              >
                {recent.map((r) => (
                  <div className="sg-row" key={r.meta}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: P.accent,
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                      }}
                    >
                      🛡️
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
                      className="sg-btn accent"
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
