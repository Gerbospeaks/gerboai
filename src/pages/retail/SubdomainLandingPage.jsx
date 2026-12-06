import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import { useSubdomain } from "../../hooks/useSubdomain";
import { getIndustryConfig } from "../../config/industryConfig";
import logotop from "../../assets/img/retail-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#1D4ED8", // retail blue
  accentDark: "#1E3A8A",
  accentLight: "#EAF1FE",
  accentMid: "#CCDDFB",
  page: "#dfe5f0",
  main: "#f7f9fd",
  white: "#ffffff",
  ink: "#0F172A",
  text: "#47566E",
  muted: "#8693A8",
  line: "#e8edf5",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .rl-page { min-height:100vh; background:${P.page}; padding:40px 24px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .rl-frame { max-width:1180px; margin:0 auto; background:${P.white}; border-radius:28px; overflow:hidden; overflow:clip; display:grid; grid-template-columns:220px minmax(0,1fr) 290px; grid-template-rows:minmax(0,1fr); height:min(760px, calc(100vh - 80px)); min-height:620px; box-shadow:0 20px 60px rgba(15,23,42,.14); }
  .rl-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .rl-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .rl-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .rl-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .rl-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .rl-nav:hover, .rl-nav.active { color:${P.accent}; }
  .rl-nav:focus-visible, .rl-btn:focus-visible, .rl-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .rl-nav .ico { width:18px; text-align:center; font-size:14px; }

  .rl-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(15,23,42,.12); padding:14px; text-align:center; }

  .rl-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(15,23,42,.08); overflow:hidden; position:relative; }
  .rl-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .rl-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .rl-section { background:${P.white}; border-radius:12px; padding:24px; margin-bottom:14px; box-shadow:0 2px 8px rgba(15,23,42,.08); scroll-margin-top:12px; }
  .rl-section h2 { font-size:1.2rem; font-weight:500; margin:0 0 16px; }
  .rl-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
  .rl-tile { border:1px solid ${P.line}; border-radius:10px; padding:14px; display:flex; flex-direction:column; }
  .rl-tile h3 { font-size:12px; font-weight:600; margin:0 0 4px; }
  .rl-tile p, .rl-tile li { font-size:10.5px; line-height:1.6; color:${P.text}; margin:0; }
  .rl-tile ul { padding-left:16px; margin:10px 0 14px; flex:1; }
  .rl-faq { border-top:1px solid ${P.line}; padding:11px 0; font-size:11.5px; }
  .rl-faq summary { cursor:pointer; font-weight:600; }
  .rl-faq p { color:${P.text}; line-height:1.7; margin:8px 0 0; }

  .rl-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .rl-btn:hover { transform:translateY(-1px); }
  .rl-btn.white { background:${P.white}; color:${P.ink}; }
  .rl-btn.accent { background:${P.accent}; color:${P.white}; }
  .rl-btn.accent:hover { background:${P.accentDark}; }
  .rl-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .rl-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .rl-avatars { display:flex; align-items:center; }
  .rl-avatar { width:26px; height:26px; border-radius:50%; border:2px solid #fff; background:${P.accentMid}; color:${P.accentDark}; font-size:8.5px; font-weight:600; display:grid; place-items:center; margin-left:-6px; }
  .rl-avatar:first-child { margin-left:0; }
  .rl-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .rl-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(15,23,42,.05); }
  .rl-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .rl-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(15,23,42,.1); background:#fff; }

  .rl-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .rl-frame { grid-template-columns:200px minmax(0,1fr); grid-template-rows:none; height:auto; }
    .rl-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
  }
  @media (max-width: 720px) {
    .rl-page { padding:12px; }
    .rl-frame { grid-template-columns:minmax(0,1fr); border-radius:20px; }
    .rl-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .rl-contact { display:none; }
    .rl-side { flex-direction:row; flex-wrap:wrap; gap:6px; }
    .rl-side > img { flex-basis:100%; object-fit:contain; object-position:left; }
    .rl-side > div:not(.rl-contact) { display:contents; }
    .rl-group { display:none; }
    .rl-nav { width:auto; gap:6px; padding:6px 10px; border:1px solid ${P.line}; border-radius:99px; }
    .rl-card { flex-direction:column; align-items:flex-start; }
    .rl-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .rl-btn { transition:none; } }
`;

/* ─── Defaults (used when industryConfig has no value) ─────────────────── */
const DEFAULT_STEPS = [
  {
    icon: "📦",
    title: "Add your products",
    desc: "Capture prices, cost, SKU and stock levels once.",
  },
  {
    icon: "🛒",
    title: "Ring up the sale",
    desc: "Tap products into the cart. VAT is calculated and stock is updated.",
  },
  {
    icon: "📊",
    title: "Track your store",
    desc: "See paid, pending and overdue invoices and what needs restocking.",
  },
];

const DEFAULT_FEATURES = [
  {
    icon: "🛒",
    title: "Point of sale",
    desc: "Record cash, card, EFT, SnapScan and Zapper sales.",
  },
  {
    icon: "📦",
    title: "Stock control",
    desc: "Low and out-of-stock alerts, updated as you sell.",
  },
  {
    icon: "🧾",
    title: "Invoicing",
    desc: "Itemised invoices with optional 15% VAT and your banking details.",
  },
  {
    icon: "💹",
    title: "Product margins",
    desc: "See the margin on each product from its price and cost.",
  },
  {
    icon: "👥",
    title: "Customers",
    desc: "Keep your customer list and contact details in one place.",
  },
  {
    icon: "📑",
    title: "VAT report",
    desc: "Keep an eye on the VAT collected on your sales.",
  },
];

const DEFAULT_FAQS = [
  {
    q: "Which payment methods can I record?",
    a: "Cash, card, EFT, SnapScan and Zapper.",
  },
  {
    q: "Will I know when stock is running low?",
    a: "Yes. Set a minimum level per product and the dashboard flags it.",
  },
  {
    q: "Can I invoice without VAT?",
    a: "Yes. VAT at 15% can be switched on or off on each invoice.",
  },
];

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Avatars({ initials, onAdd }) {
  return (
    <div className="rl-avatars">
      {initials.map((n) => (
        <span key={n} className="rl-avatar" aria-hidden="true">
          {n}
        </span>
      ))}
      {onAdd && (
        <button className="rl-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the blue card: shop + cashier */
function ArtStore() {
  const item = (emoji, left, top, size) => (
    <span style={{ position: "absolute", left, top, fontSize: size }}>
      {emoji}
    </span>
  );
  return (
    <div className="rl-art" aria-hidden="true">
      {item("🏪", 0, 40, 50)}
      {item("🧑🏽‍💼", 72, 16, 64)}
      {item("🛍️", 150, 48, 52)}
      {item("📦", 188, 8, 30)}
    </div>
  );
}

/* Art for the light card: phone with sales receipt */
function ArtPhone() {
  return (
    <div className="rl-art" aria-hidden="true" style={{ width: 200 }}>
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
          boxShadow: "0 12px 24px rgba(30,58,138,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>Sale · Card</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R483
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

  const steps = config.howItWorks || DEFAULT_STEPS;
  const features = config.features || DEFAULT_FEATURES;
  const pricing = config.pricing || [];
  const faqs = config.faqs || DEFAULT_FAQS;
  const testimonials = config.testimonials || [];
  const feedback = testimonials[0];

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "retail");
    navigate("/register?industry=retail");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Invoices", onClick: goRegister },
        { icon: "📦", label: "Products & stock", onClick: goRegister },
      ],
    },
    {
      title: "Explore",
      items: [
        { icon: "🧭", label: "How it works", onClick: () => scrollToId("how") },
        {
          icon: "✨",
          label: "Features",
          onClick: () => scrollToId("features"),
        },
        ...(pricing.length
          ? [
              {
                icon: "💳",
                label: "Pricing",
                onClick: () => scrollToId("pricing"),
              },
            ]
          : []),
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
    { name: "Counter sale", meta: "Card · R483.00" },
    { name: "Wholesale order", meta: "INV-0204 · R3 450.00" },
  ];

  const title = "Retail POS, Stock & Invoicing Software | GerboAI";
  const description =
    "Record sales, track stock and create VAT invoices. Built for African retail stores.";
  const url = "https://retail.gerboai.com/";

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
            name: "GerboAI for Retail",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="rl-page">
        <div className="rl-frame">
          {/* ── Sidebar ── */}
          <aside className="rl-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="rl-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`rl-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="rl-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏽‍💼</div>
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
          <section className="rl-main" aria-label="Welcome to GerboAI">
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
                  STORE DASHBOARD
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
                  <span>🛒</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: blue */}
            <div
              className="rl-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for retail
                </h2>
                <p>
                  Sales, stock and invoices in one place, so you can focus on
                  your customers.
                </p>
                <button className="rl-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtStore />
            </div>

            {/* Card 2: light */}
            <div className="rl-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Ring up a sale
                  <br />
                  and track your stock
                </h2>
                <p style={{ color: P.text }}>
                  Tap products into the cart and take payment. Stock levels
                  update with every sale.
                </p>
                <button className="rl-btn accent" onClick={goRegister}>
                  Try the point of sale
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* How it works */}
            <div className="rl-section" id="how">
              <h2>Up and running in three steps</h2>
              <div className="rl-grid">
                {steps.map((st, i) => (
                  <div className="rl-tile" key={st.title}>
                    <span style={{ fontSize: 20, marginBottom: 8 }}>
                      {st.icon}
                    </span>
                    <h3>
                      {i + 1}. {st.title}
                    </h3>
                    <p>{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="rl-section" id="features">
              <h2>Everything your store needs</h2>
              <div className="rl-grid">
                {features.map((f) => (
                  <div className="rl-tile" key={f.title}>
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
            {pricing.length > 0 && (
              <div className="rl-section" id="pricing">
                <h2>Simple, honest pricing</h2>
                <div className="rl-grid">
                  {pricing.map((plan) => (
                    <div
                      className="rl-tile"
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
                        className={`rl-btn ${plan.highlight ? "accent" : "soft"}`}
                        onClick={goRegister}
                      >
                        {plan.cta}
                      </button>
                    </div>
                  ))}
                </div>
                <img
                  src={google}
                  alt="Get it on Google Play"
                  style={{ height: 34, marginTop: 14 }}
                />
              </div>
            )}

            {/* Testimonials */}
            {testimonials.length > 0 && (
              <div className="rl-section" id="testimonials">
                <h2>What retailers say</h2>
                <div className="rl-grid">
                  {testimonials.map((t) => (
                    <div className="rl-tile" key={t.name}>
                      <p style={{ flex: 1 }}>"{t.quote}"</p>
                      <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="rl-section" id="faq">
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <details className="rl-faq" key={f.q}>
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
          <aside className="rl-right">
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
              <p className="rl-label">YOUR CUSTOMERS</p>
              <Avatars initials={["TM", "AK", "SN", "JP", "LD", "RB"]} />

              <p className="rl-label">ADD QUICK INVOICE</p>
              <div className="rl-input">
                <input placeholder="Customer name" aria-label="Customer name" />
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
                  <p className="rl-label">OWNER FEEDBACK</p>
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
              <p className="rl-label">STORE TEAM</p>
              <Avatars initials={["MK", "DS", "NV", "CJ"]} onAdd={goRegister} />

              <button
                className="rl-btn soft"
                style={{ marginTop: 16 }}
                onClick={goRegister}
              >
                + Add new sale
              </button>

              <p
                style={{ fontSize: 13, fontWeight: 600, margin: "22px 0 10px" }}
              >
                Sample sales
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                {recent.map((r) => (
                  <div className="rl-row" key={r.name}>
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
                      🛍️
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
                      className="rl-btn accent"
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
