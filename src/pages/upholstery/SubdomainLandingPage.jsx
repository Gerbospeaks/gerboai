import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import logotop from "../../assets/img/upholstery-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#8B4A6B", // rose plum
  accentDark: "#6B3352",
  accentLight: "#F8EDF3",
  accentMid: "#EDD3E1",
  page: "#ece1e7",
  main: "#fcf8fa",
  white: "#ffffff",
  ink: "#2A1820",
  text: "#6A4E5C",
  muted: "#A48C99",
  line: "#f3eaee",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .up-page { min-height:100vh; background:${P.page}; padding:0px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .up-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; overflow:clip; display:grid; grid-template-columns:220px minmax(0,1fr) 290px; grid-template-rows:minmax(0,1fr); height:min(760px, calc(100vh - 80px)); min-height:620px; box-shadow:0 20px 60px rgba(42,24,32,.14); }
  .up-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .up-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .up-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .up-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .up-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .up-nav:hover, .up-nav.active { color:${P.accent}; }
  .up-nav:focus-visible, .up-btn:focus-visible, .up-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .up-nav .ico { width:18px; text-align:center; font-size:14px; }

  .up-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(42,24,32,.12); padding:14px; text-align:center; }

  .up-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(42,24,32,.08); overflow:hidden; position:relative; }
  .up-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .up-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .up-section { background:${P.white}; border-radius:12px; padding:24px; margin-bottom:14px; box-shadow:0 2px 8px rgba(42,24,32,.08); scroll-margin-top:12px; }
  .up-section h2 { font-size:1.2rem; font-weight:500; margin:0 0 16px; }
  .up-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
  .up-tile { border:1px solid ${P.line}; border-radius:10px; padding:14px; display:flex; flex-direction:column; }
  .up-tile h3 { font-size:12px; font-weight:600; margin:0 0 4px; }
  .up-tile p, .up-tile li { font-size:10.5px; line-height:1.6; color:${P.text}; margin:0; }
  .up-tile ul { padding-left:16px; margin:10px 0 14px; flex:1; }
  .up-faq { border-top:1px solid ${P.line}; padding:11px 0; font-size:11.5px; }
  .up-faq summary { cursor:pointer; font-weight:600; }
  .up-faq p { color:${P.text}; line-height:1.7; margin:8px 0 0; }

  .up-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .up-btn:hover { transform:translateY(-1px); }
  .up-btn.white { background:${P.white}; color:${P.ink}; }
  .up-btn.accent { background:${P.accent}; color:${P.white}; }
  .up-btn.accent:hover { background:${P.accentDark}; }
  .up-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .up-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .up-avatars { display:flex; align-items:center; }
  .up-avatar { width:26px; height:26px; border-radius:50%; border:2px solid #fff; background:${P.accentMid}; color:${P.accentDark}; font-size:8.5px; font-weight:600; display:grid; place-items:center; margin-left:-6px; }
  .up-avatar:first-child { margin-left:0; }
  .up-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .up-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(42,24,32,.05); }
  .up-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .up-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(42,24,32,.1); background:#fff; }

  .up-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .up-frame { grid-template-columns:200px minmax(0,1fr); grid-template-rows:none; height:auto; }
    .up-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
  }
  @media (max-width: 720px) {
    .up-page { padding:12px; }
    .up-frame { grid-template-columns:minmax(0,1fr); border-radius:20px; }
    .up-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .up-contact { display:none; }
    .up-side { flex-direction:row; flex-wrap:wrap; gap:6px; }
    .up-side > img { flex-basis:100%; object-fit:contain; object-position:left; }
    .up-side > div:not(.up-contact) { display:contents; }
    .up-group { display:none; }
    .up-nav { width:auto; gap:6px; padding:6px 10px; border:1px solid ${P.line}; border-radius:99px; }
    .up-card { flex-direction:column; align-items:flex-start; }
    .up-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .up-btn { transition:none; } }
`;

/* ─── Content ─────────────────────────────────────────────────────────── */
const STEPS = [
  {
    icon: "📏",
    title: "Build a Quote",
    desc: "Log the client, fabric grades, foam spec, labour time, and any trimmings. Send a professional itemised quote in minutes — straight from your phone at a client's home.",
  },
  {
    icon: "📩",
    title: "Send the Invoice",
    desc: "One tap sends a VAT-compliant invoice via email, SMS, or WhatsApp PDF. Clients get it instantly — no chasing, no printing.",
  },
  {
    icon: "💳",
    title: "Get Paid Instantly",
    desc: "Customers pay via EFT, PayFast, or SnapScan. You get notified the moment money lands. No more end-of-month awkward calls.",
  },
];

const FEATURES = [
  {
    icon: "📏",
    title: "Quote Builder",
    desc: "Create itemised quotes with fabric types, foam grades, labour, and trimmings — all in minutes. Send from the client's lounge before you leave.",
  },
  {
    icon: "🧵",
    title: "Job Cost Tracking",
    desc: "Log materials per project so you always know what a job actually costs you. Stop underquoting on fabric-heavy commissions.",
  },
  {
    icon: "🗂️",
    title: "Client Records",
    desc: "Full histories of every client, project, and payment in one place. See past jobs instantly when a client calls back for a dining set.",
  },
  {
    icon: "💳",
    title: "Instant Payments",
    desc: "Accept EFT, PayFast, or SnapScan with payment links embedded on every invoice. Customers pay the moment they open it.",
  },
  {
    icon: "🪡",
    title: "Fabric & Stock Log",
    desc: "Track rolls of fabric, foam, batting, and sundries across projects. Know exactly what's in the studio before you price the next job.",
  },
  {
    icon: "📊",
    title: "Business Reports",
    desc: "Monthly revenue, outstanding balances, and job profitability at a glance. Know exactly where your business stands.",
  },
  {
    icon: "🔔",
    title: "Payment Reminders",
    desc: "Automatically chase overdue invoices with polite reminders — so you can focus on the stitching, not the admin.",
  },
  {
    icon: "📱",
    title: "Mobile-First",
    desc: "Send quotes and invoices from your phone at a client's home. No laptop, no delay. Fully mobile-responsive from the ground up.",
  },
  {
    icon: "🧾",
    title: "VAT-Compliant",
    desc: "Every invoice is SARS-compliant. Set VAT-inclusive or exclusive pricing per quote. Audit-ready from day one.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    desc: "For sole traders just getting started",
    features: [
      "5 invoices / month",
      "Basic quote builder",
      "Client records",
      "PDF export",
      "Email support",
    ],
    cta: "Get Started Free",
  },
  {
    name: "Studio",
    price: "R99",
    period: "/month",
    desc: "For established upholstery businesses",
    highlight: true,
    features: [
      "Unlimited invoices & quotes",
      "Job cost tracking",
      "Fabric & stock log",
      "Payment links (EFT, PayFast)",
      "Monthly reports",
      "Email & WhatsApp delivery",
      "Payment reminders",
    ],
    cta: "Start 14-Day Free Trial",
  },
  {
    name: "Workshop",
    price: "R199",
    period: "/month",
    desc: "For studios with multiple staff",
    features: [
      "Everything in Studio",
      "Up to 5 users",
      "Multi-job dashboard",
      "Custom invoice branding",
      "Xero / QuickBooks sync",
      "Priority support",
    ],
    cta: "Contact Sales",
  },
];

const FAQS = [
  {
    q: "Is GerboAI built specifically for upholstery?",
    a: "Yes. The quote templates, fabric tracking fields, and job costing tools are all designed around how upholstery and soft furnishing businesses actually work — not adapted from generic invoicing software.",
  },
  {
    q: "Can I use it on site at a client's home?",
    a: "Absolutely. GerboAI is fully mobile-responsive. You can create and send quotes directly from a client's lounge, no laptop needed. Most upholsterers send their first quote within 10 minutes of signing up.",
  },
  {
    q: "Does it handle VAT automatically?",
    a: "Yes. You can set VAT-inclusive or exclusive pricing per quote, and it calculates everything correctly for SARS compliance. Every invoice includes the required fields for a valid tax invoice.",
  },
  {
    q: "Is GerboAI really free?",
    a: "Yes — our Starter plan is free forever. You get 5 invoices per month with no credit card required. When you're ready to grow, upgrade to Studio or Workshop for unlimited invoicing.",
  },
  {
    q: "What if I have a cutter or assistant?",
    a: "The Workshop plan supports up to 5 users, each with their own login and permissions. Your cutter can log fabric usage and labour while you focus on the craft.",
  },
  {
    q: "Can I import my existing client list?",
    a: "Yes, you can import clients via CSV. Our support team can also help you migrate from spreadsheets or another system — free of charge.",
  },
];

// Add real customer quotes here: { quote, name, role }. Hidden while empty.
const TESTIMONIALS = [];

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Avatars({ initials, onAdd }) {
  return (
    <div className="up-avatars">
      {initials.map((n) => (
        <span key={n} className="up-avatar" aria-hidden="true">
          {n}
        </span>
      ))}
      {onAdd && (
        <button className="up-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the plum card: sofa, thread, needle + upholsterer */
function ArtStudio() {
  const item = (emoji, left, top, size) => (
    <span style={{ position: "absolute", left, top, fontSize: size }}>
      {emoji}
    </span>
  );
  return (
    <div className="up-art" aria-hidden="true">
      {item("🛋️", 0, 40, 50)}
      {item("🧑🏽‍🔧", 72, 16, 64)}
      {item("🧵", 150, 48, 52)}
      {item("🪡", 188, 8, 30)}
    </div>
  );
}

/* Art for the light card: phone with upholstery invoice */
function ArtPhone() {
  return (
    <div className="up-art" aria-hidden="true" style={{ width: 200 }}>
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
          boxShadow: "0 12px 24px rgba(107,51,82,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>INV-0031 · Sofa</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R7 912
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
  const steps = STEPS;
  const features = FEATURES;
  const pricing = PRICING;
  const faqs = FAQS;
  const testimonials = TESTIMONIALS;
  const feedback = testimonials[0];

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "upholstery");
    navigate("/register?industry=upholstery");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Quotes & invoices", onClick: goRegister },
        { icon: "🧵", label: "Fabric & stock", onClick: goRegister },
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
    { name: "3-seater sofa reupholster", meta: "INV-0031 · R7 912.00" },
    { name: "Dining chair set", meta: "INV-0030 · R3 450.00" },
  ];

  const title = "Quoting & Invoicing Software for Upholsterers | GerboAI";
  const description =
    "Build itemised quotes, track fabric and job costs, and send VAT invoices. Built for African upholsterers and soft furnishing studios. Free plan available.";
  const url = "https://upholstery.gerboai.com/";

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
            name: "GerboAI for Upholstery",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="up-page">
        <div className="up-frame">
          {/* ── Sidebar ── */}
          <aside className="up-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="up-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`up-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="up-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏽‍🔧</div>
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
          <section className="up-main" aria-label="Welcome to GerboAI">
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
                  STUDIO DASHBOARD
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
                  <span>🛋️</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: plum */}
            <div
              className="up-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for upholstery
                </h2>
                <p>
                  Quote the job, track your materials and get paid faster. Built
                  for African upholsterers and soft furnishing studios.
                </p>
                <button className="up-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtStudio />
            </div>

            {/* Card 2: light */}
            <div className="up-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Quote a job
                  <br />
                  in under 60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Add fabric, foam, labour and trimmings, then send an itemised
                  quote before you leave the client's home.
                </p>
                <button className="up-btn accent" onClick={goRegister}>
                  Create a quote
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* How it works */}
            <div className="up-section" id="how">
              <h2>From quote to payment in three steps</h2>
              <div className="up-grid">
                {steps.map((st, i) => (
                  <div className="up-tile" key={st.title}>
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
            <div className="up-section" id="features">
              <h2>Every tool your upholstery business needs</h2>
              <div className="up-grid">
                {features.map((f) => (
                  <div className="up-tile" key={f.title}>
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
            <div className="up-section" id="pricing">
              <h2>Simple, honest pricing</h2>
              <div className="up-grid">
                {pricing.map((plan) => (
                  <div
                    className="up-tile"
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
                      className={`up-btn ${plan.highlight ? "accent" : "soft"}`}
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
              <div className="up-section" id="testimonials">
                <h2>What upholsterers say</h2>
                <div className="up-grid">
                  {testimonials.map((t) => (
                    <div className="up-tile" key={t.name}>
                      <p style={{ flex: 1 }}>"{t.quote}"</p>
                      <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="up-section" id="faq">
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <details className="up-faq" key={f.q}>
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
          <aside className="up-right">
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
              <p className="up-label">YOUR CLIENTS</p>
              <Avatars initials={["TM", "AK", "SN", "JP", "LD", "RB"]} />

              <p className="up-label">ADD QUICK INVOICE</p>
              <div className="up-input">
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
                  <p className="up-label">CLIENT FEEDBACK</p>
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
              <p className="up-label">STUDIO TEAM</p>
              <Avatars initials={["MK", "DS", "NV", "CJ"]} onAdd={goRegister} />

              <button
                className="up-btn soft"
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
                  <div className="up-row" key={r.meta}>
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
                      🛋️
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
                      className="up-btn accent"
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
