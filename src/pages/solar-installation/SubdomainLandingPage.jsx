import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import { useSubdomain } from "../../hooks/useSubdomain";
import { getIndustryConfig } from "../../config/industryConfig";
import logotop from "../../assets/img/solar-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#A15C07", // sun (dark enough for white text)
  accentDark: "#7C4504",
  accentLight: "#FEF5DC",
  accentMid: "#FBE5A6",
  page: "#ece7da",
  main: "#fdfbf5",
  white: "#ffffff",
  ink: "#1F1A0E",
  text: "#645A45",
  muted: "#9E947E",
  line: "#f2eee2",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .sl-page { min-height:100vh; background:${P.page}; padding:0px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .sl-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; overflow:clip; display:grid; grid-template-columns:220px minmax(0,1fr) 290px; grid-template-rows:minmax(0,1fr); height:min(760px, calc(100vh - 80px)); min-height:620px; box-shadow:0 20px 60px rgba(31,26,14,.14); }
  .sl-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .sl-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .sl-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .sl-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .sl-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .sl-nav:hover, .sl-nav.active { color:${P.accent}; }
  .sl-nav:focus-visible, .sl-btn:focus-visible, .sl-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .sl-nav .ico { width:18px; text-align:center; font-size:14px; }

  .sl-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(31,26,14,.12); padding:14px; text-align:center; }

  .sl-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(31,26,14,.08); overflow:hidden; position:relative; }
  .sl-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .sl-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .sl-section { background:${P.white}; border-radius:12px; padding:24px; margin-bottom:14px; box-shadow:0 2px 8px rgba(31,26,14,.08); scroll-margin-top:12px; }
  .sl-section h2 { font-size:1.2rem; font-weight:500; margin:0 0 16px; }
  .sl-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
  .sl-tile { border:1px solid ${P.line}; border-radius:10px; padding:14px; display:flex; flex-direction:column; }
  .sl-tile h3 { font-size:12px; font-weight:600; margin:0 0 4px; }
  .sl-tile p, .sl-tile li { font-size:10.5px; line-height:1.6; color:${P.text}; margin:0; }
  .sl-tile ul { padding-left:16px; margin:10px 0 14px; flex:1; }
  .sl-faq { border-top:1px solid ${P.line}; padding:11px 0; font-size:11.5px; }
  .sl-faq summary { cursor:pointer; font-weight:600; }
  .sl-faq p { color:${P.text}; line-height:1.7; margin:8px 0 0; }

  .sl-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .sl-btn:hover { transform:translateY(-1px); }
  .sl-btn.white { background:${P.white}; color:${P.ink}; }
  .sl-btn.accent { background:${P.accent}; color:${P.white}; }
  .sl-btn.accent:hover { background:${P.accentDark}; }
  .sl-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .sl-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .sl-avatars { display:flex; align-items:center; }
  .sl-avatar { width:26px; height:26px; border-radius:50%; border:2px solid #fff; background:${P.accentMid}; color:${P.accentDark}; font-size:8.5px; font-weight:600; display:grid; place-items:center; margin-left:-6px; }
  .sl-avatar:first-child { margin-left:0; }
  .sl-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .sl-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(31,26,14,.05); }
  .sl-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .sl-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(31,26,14,.1); background:#fff; }

  .sl-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .sl-frame { grid-template-columns:200px minmax(0,1fr); grid-template-rows:none; height:auto; }
    .sl-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
  }
  @media (max-width: 720px) {
    .sl-page { padding:12px; }
    .sl-frame { grid-template-columns:minmax(0,1fr); border-radius:20px; }
    .sl-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .sl-contact { display:none; }
    .sl-side { flex-direction:row; flex-wrap:wrap; gap:6px; }
    .sl-side > img { flex-basis:100%; object-fit:contain; object-position:left; }
    .sl-side > div:not(.sl-contact) { display:contents; }
    .sl-group { display:none; }
    .sl-nav { width:auto; gap:6px; padding:6px 10px; border:1px solid ${P.line}; border-radius:99px; }
    .sl-card { flex-direction:column; align-items:flex-start; }
    .sl-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .sl-btn { transition:none; } }
`;

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Avatars({ initials, onAdd }) {
  return (
    <div className="sl-avatars">
      {initials.map((n) => (
        <span key={n} className="sl-avatar" aria-hidden="true">
          {n}
        </span>
      ))}
      {onAdd && (
        <button className="sl-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the sun card: sun, panels, battery + installer */
function ArtSolar() {
  const item = (emoji, left, top, size) => (
    <span style={{ position: "absolute", left, top, fontSize: size }}>
      {emoji}
    </span>
  );
  return (
    <div className="sl-art" aria-hidden="true">
      {item("🔋", 0, 40, 50)}
      {item("👷🏽", 72, 16, 64)}
      {item("☀️", 150, 48, 52)}
      {item("⚡", 188, 8, 30)}
    </div>
  );
}

/* Art for the light card: phone with installation invoice */
function ArtPhone() {
  return (
    <div className="sl-art" aria-hidden="true" style={{ width: 200 }}>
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
          boxShadow: "0 12px 24px rgba(124,69,4,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>INV-0042 · Install</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R83 490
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
    localStorage.setItem("pendingDashboardId", "solarinstallation");
    navigate("/register?industry=solarinstallation");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Quotes & invoices", onClick: goRegister },
        { icon: "🛠️", label: "Job cards", onClick: goRegister },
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
    { name: "5kW solar installation", meta: "INV-0042 · R83 490.00" },
    { name: "Battery upgrade", meta: "INV-0041 · R25 300.00" },
  ];

  const title = "Quoting & Invoicing Software for Solar Installers | GerboAI";
  const description =
    "Create installation quotes and VAT invoices. Built for African solar installers and energy contractors. Free plan available.";
  const url = "https://solar.gerboai.com/";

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
            name: "GerboAI for Solar",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="sl-page">
        <div className="sl-frame">
          {/* ── Sidebar ── */}
          <aside className="sl-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="sl-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`sl-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="sl-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>👷🏽</div>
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
          <section className="sl-main" aria-label="Welcome to GerboAI">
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
                  SOLAR DASHBOARD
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
                  <span>☀️</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: sun */}
            <div
              className="sl-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for solar
                </h2>
                <p>
                  Quote your installs, send invoices and get paid faster. Built
                  for African solar installers and energy contractors.
                </p>
                <button className="sl-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtSolar />
            </div>

            {/* Card 2: light */}
            <div className="sl-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Quote an install
                  <br />
                  in under 60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Add panels, inverters, batteries and labour, with VAT
                  calculated on one document.
                </p>
                <button className="sl-btn accent" onClick={goRegister}>
                  Create a quote
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* Features */}
            <div className="sl-section" id="features">
              <h2>Everything your solar business needs</h2>
              <div className="sl-grid">
                {features.map((f) => (
                  <div className="sl-tile" key={f.title}>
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
            <div className="sl-section" id="pricing">
              <h2>Simple, honest pricing</h2>
              <div className="sl-grid">
                {pricing.map((plan) => (
                  <div
                    className="sl-tile"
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
                      className={`sl-btn ${plan.highlight ? "accent" : "soft"}`}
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
              <div className="sl-section" id="testimonials">
                <h2>What installers say</h2>
                <div className="sl-grid">
                  {testimonials.map((t) => (
                    <div className="sl-tile" key={t.name}>
                      <p style={{ flex: 1 }}>"{t.quote}"</p>
                      <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="sl-section" id="faq">
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <details className="sl-faq" key={f.q}>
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
          <aside className="sl-right">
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
              <p className="sl-label">YOUR CLIENTS</p>
              <Avatars initials={["TM", "AK", "SN", "JP", "LD", "RB"]} />

              <p className="sl-label">ADD QUICK INVOICE</p>
              <div className="sl-input">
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
                  <p className="sl-label">INSTALLER FEEDBACK</p>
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
              <p className="sl-label">INSTALL TEAM</p>
              <Avatars initials={["MK", "DS", "NV", "CJ"]} onAdd={goRegister} />

              <button
                className="sl-btn soft"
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
                  <div className="sl-row" key={r.meta}>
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
                      ☀️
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
                      className="sl-btn accent"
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
