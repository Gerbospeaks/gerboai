import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import { useSubdomain } from "../../hooks/useSubdomain";
import { getIndustryConfig } from "../../config/industryConfig";
import logotop from "../../assets/img/restaurants-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#B83D0B", // rust
  accentDark: "#8F2F08",
  accentLight: "#FDEEE6",
  accentMid: "#F8D5C3",
  page: "#ede3de",
  main: "#fdf9f7",
  white: "#ffffff",
  ink: "#24130C",
  text: "#6B5248",
  muted: "#A8938A",
  line: "#f3ebe7",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .rt-page { min-height:100vh; background:${P.page}; padding:0px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .rt-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; overflow:clip; display:grid; grid-template-columns:220px minmax(0,1fr) 290px; grid-template-rows:minmax(0,1fr); height:min(760px, calc(100vh - 80px)); min-height:620px; box-shadow:0 20px 60px rgba(36,19,12,.14); }
  .rt-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .rt-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .rt-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .rt-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .rt-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .rt-nav:hover, .rt-nav.active { color:${P.accent}; }
  .rt-nav:focus-visible, .rt-btn:focus-visible, .rt-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .rt-nav .ico { width:18px; text-align:center; font-size:14px; }

  .rt-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(36,19,12,.12); padding:14px; text-align:center; }

  .rt-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(36,19,12,.08); overflow:hidden; position:relative; }
  .rt-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .rt-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .rt-section { background:${P.white}; border-radius:12px; padding:24px; margin-bottom:14px; box-shadow:0 2px 8px rgba(36,19,12,.08); scroll-margin-top:12px; }
  .rt-section h2 { font-size:1.2rem; font-weight:500; margin:0 0 16px; }
  .rt-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
  .rt-tile { border:1px solid ${P.line}; border-radius:10px; padding:14px; display:flex; flex-direction:column; }
  .rt-tile h3 { font-size:12px; font-weight:600; margin:0 0 4px; }
  .rt-tile p, .rt-tile li { font-size:10.5px; line-height:1.6; color:${P.text}; margin:0; }
  .rt-tile ul { padding-left:16px; margin:10px 0 14px; flex:1; }
  .rt-tabs { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; }
  .rt-tab { border:1px solid ${P.line}; background:none; border-radius:99px; padding:5px 12px; font:500 10.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; }
  .rt-tab.active { background:${P.accent}; border-color:${P.accent}; color:#fff; }
  .rt-faq { border-top:1px solid ${P.line}; padding:11px 0; font-size:11.5px; }
  .rt-faq summary { cursor:pointer; font-weight:600; }
  .rt-faq p { color:${P.text}; line-height:1.7; margin:8px 0 0; }

  .rt-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .rt-btn:hover { transform:translateY(-1px); }
  .rt-btn.white { background:${P.white}; color:${P.ink}; }
  .rt-btn.accent { background:${P.accent}; color:${P.white}; }
  .rt-btn.accent:hover { background:${P.accentDark}; }
  .rt-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .rt-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .rt-avatars { display:flex; align-items:center; }
  .rt-avatar { width:26px; height:26px; border-radius:50%; border:2px solid #fff; background:${P.accentMid}; color:${P.accentDark}; font-size:8.5px; font-weight:600; display:grid; place-items:center; margin-left:-6px; }
  .rt-avatar:first-child { margin-left:0; }
  .rt-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .rt-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(36,19,12,.05); }
  .rt-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .rt-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(36,19,12,.1); background:#fff; }

  .rt-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .rt-frame { grid-template-columns:200px minmax(0,1fr); grid-template-rows:none; height:auto; }
    .rt-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
  }
  @media (max-width: 720px) {
    .rt-page { padding:12px; }
    .rt-frame { grid-template-columns:minmax(0,1fr); border-radius:20px; }
    .rt-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .rt-contact { display:none; }
    .rt-side { flex-direction:row; flex-wrap:wrap; gap:6px; }
    .rt-side > img { flex-basis:100%; object-fit:contain; object-position:left; }
    .rt-side > div:not(.rt-contact) { display:contents; }
    .rt-group { display:none; }
    .rt-nav { width:auto; gap:6px; padding:6px 10px; border:1px solid ${P.line}; border-radius:99px; }
    .rt-card { flex-direction:column; align-items:flex-start; }
    .rt-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .rt-btn { transition:none; } }
`;

/* ─── Defaults (used when industryConfig has no value) ─────────────────── */
const DEFAULT_STEPS = [
  {
    icon: "🧾",
    title: "Build the Bill",
    desc: "Add menu items, covers, and any extras. Your prices and VAT are calculated instantly.",
  },
  {
    icon: "📲",
    title: "Send to the Customer",
    desc: "Share a professional invoice via WhatsApp, email or a QR code at the table.",
  },
  {
    icon: "💳",
    title: "Get Paid on the Spot",
    desc: "Customers pay via EFT, card or cash. Your dashboard updates the moment it clears.",
  },
];

const DEFAULT_PLATFORM = [
  {
    category: "billing",
    icon: "🧾",
    title: "Table Invoicing",
    desc: "Generate itemised bills per table, split bills between guests, and add covers charges in seconds.",
    tags: ["Split billing", "Table numbers"],
  },
  {
    category: "billing",
    icon: "📦",
    title: "Catering Quotes",
    desc: "Build detailed catering proposals with per-head pricing, deposits and event breakdowns. Convert to invoice in one click.",
    tags: ["Per-head pricing", "Deposit tracking"],
  },
  {
    category: "billing",
    icon: "🔁",
    title: "Recurring Orders",
    desc: "Set up repeat invoices for corporate lunch accounts, office delivery clients or monthly regulars.",
    tags: ["Auto-billing", "Corporate accounts"],
  },
  {
    category: "billing",
    icon: "💳",
    title: "Deposit Management",
    desc: "Collect booking deposits upfront. Track what's owed and auto-apply deposits to the final event bill.",
    tags: ["Booking deposits", "Event billing"],
  },
  {
    category: "operations",
    icon: "📋",
    title: "Menu & Pricing",
    desc: "Manage your full menu with prices, descriptions and categories. Update once — all invoices reflect the change.",
    tags: ["Centralised menu", "Easy updates"],
  },
  {
    category: "operations",
    icon: "📅",
    title: "Reservations Log",
    desc: "Track upcoming bookings, covers and special requests. Link reservations directly to invoices when the table pays.",
    tags: ["Covers tracking", "Special requests"],
  },
  {
    category: "operations",
    icon: "🧑‍🍳",
    title: "Staff & Sections",
    desc: "Assign waitstaff to sections or tables. Track which server raised each invoice for tips and performance.",
    tags: ["Waiter tracking", "Section management"],
  },
  {
    category: "operations",
    icon: "📊",
    title: "Daily Sales Report",
    desc: "Close the day with a breakdown of covers, revenue, top-selling items and outstanding payments.",
    tags: ["End-of-day", "Revenue summary"],
  },
  {
    category: "payments",
    icon: "💰",
    title: "Multi-Payment Types",
    desc: "Accept cash, EFT, card and split payments on the same bill. Reconcile in one view.",
    tags: ["Split payments", "Cash & card"],
  },
  {
    category: "payments",
    icon: "📤",
    title: "WhatsApp Invoicing",
    desc: "Send a PDF invoice directly to a customer's WhatsApp — no app download, no portal login required.",
    tags: ["Instant delivery", "No app needed"],
  },
  {
    category: "compliance",
    icon: "🛡️",
    title: "VAT Invoices",
    desc: "Every invoice is SARS-compliant with your VAT number, correct line-item tax and totals automatically calculated.",
    tags: ["SARS-compliant", "Auto VAT"],
  },
  {
    category: "compliance",
    icon: "📁",
    title: "Invoice History",
    desc: "Search, filter and export your full invoice archive by date, client or amount. Always audit-ready.",
    tags: ["Full archive", "Export to CSV"],
  },
];

const DEFAULT_FEATURES = [
  {
    icon: "🧾",
    title: "Instant Table Bills",
    desc: "Generate a full itemised bill per table with one tap. VAT, covers and extras calculated automatically.",
  },
  {
    icon: "📲",
    title: "WhatsApp Invoicing",
    desc: "Send invoices via WhatsApp PDF — no app download needed for your customers.",
  },
  {
    icon: "🍽️",
    title: "Menu Management",
    desc: "Keep your menu and prices in one place. Every invoice always reflects the latest pricing.",
  },
  {
    icon: "📅",
    title: "Catering & Events",
    desc: "Quote for functions, track deposits and convert accepted quotes to final invoices automatically.",
  },
  {
    icon: "💰",
    title: "Split Billing",
    desc: "Split the bill between guests or by item. Handle group bookings without the headache.",
  },
  {
    icon: "📊",
    title: "Sales Dashboard",
    desc: "See today's revenue, top sellers, outstanding payments and daily covers at a glance.",
  },
];

const DEFAULT_PRICING = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    desc: "Perfect for a single outlet just getting started.",
    features: [
      "Up to 30 invoices/month",
      "Menu management",
      "WhatsApp delivery",
      "VAT invoices",
      "Basic sales report",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Professional",
    price: "R299",
    period: "/month",
    desc: "For busy restaurants billing daily.",
    features: [
      "Unlimited invoices",
      "Table & catering billing",
      "Split billing",
      "Staff & section tracking",
      "Daily sales dashboard",
      "Priority support",
    ],
    cta: "Start 14-Day Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "R699",
    period: "/month",
    desc: "Multi-outlet groups and franchises.",
    features: [
      "Everything in Pro",
      "Multiple locations",
      "Franchise reporting",
      "Custom branding",
      "Dedicated account manager",
      "API access",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const DEFAULT_FAQS = [
  {
    q: "Can I use GerboAI for both dine-in and takeaway?",
    a: "Yes — you can create table invoices for dine-in customers and separate delivery or takeaway invoices. Both are VAT-compliant and can be sent via WhatsApp or email.",
  },
  {
    q: "Does it handle catering and event invoicing?",
    a: "Absolutely. Build a catering quote with per-head pricing, collect a deposit, and convert the accepted quote to a final invoice when the event is done.",
  },
  {
    q: "Can I split a bill between multiple guests?",
    a: "Yes. GerboAI supports splitting by item or equally between a set number of guests. Each person gets their own invoice or you can issue one combined bill.",
  },
  {
    q: "Is the invoice SARS VAT-compliant?",
    a: "Every invoice includes your registered VAT number, correct line-item tax and total VAT — meeting all SARS requirements for a valid tax invoice.",
  },
  {
    q: "Do my customers need to download an app?",
    a: "No. Customers receive a PDF via WhatsApp or email and can view or pay from any device without downloading anything.",
  },
  {
    q: "Can I manage multiple restaurant locations?",
    a: "Yes — the Enterprise plan supports multiple outlets under one account, with consolidated reporting and separate branding per location.",
  },
];

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Avatars({ initials, onAdd }) {
  return (
    <div className="rt-avatars">
      {initials.map((n) => (
        <span key={n} className="rt-avatar" aria-hidden="true">
          {n}
        </span>
      ))}
      {onAdd && (
        <button className="rt-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the rust card: food + chef */
function ArtKitchen() {
  const item = (emoji, left, top, size) => (
    <span style={{ position: "absolute", left, top, fontSize: size }}>
      {emoji}
    </span>
  );
  return (
    <div className="rt-art" aria-hidden="true">
      {item("🍲", 0, 40, 50)}
      {item("🧑🏽‍🍳", 72, 16, 64)}
      {item("🍽️", 150, 48, 52)}
      {item("🥤", 188, 8, 30)}
    </div>
  );
}

/* Art for the light card: phone with table bill */
function ArtPhone() {
  return (
    <div className="rt-art" aria-hidden="true" style={{ width: 200 }}>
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
          boxShadow: "0 12px 24px rgba(143,47,8,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>INV-0089 · Table</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R1 874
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
  const platform = config.dashboardFeatures || DEFAULT_PLATFORM;
  const features = config.features || DEFAULT_FEATURES;
  const pricing = config.pricing || DEFAULT_PRICING;
  const faqs = config.faqs || DEFAULT_FAQS;
  const testimonials = config.testimonials || [];
  const feedback = testimonials[0];

  const [tab, setTab] = useState("all");
  const tabs = ["all", ...new Set(platform.map((f) => f.category))];
  const visible =
    tab === "all" ? platform : platform.filter((f) => f.category === tab);

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "restaurants");
    navigate("/register?industry=restaurants");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Table invoices", onClick: goRegister },
        { icon: "📅", label: "Catering quotes", onClick: goRegister },
      ],
    },
    {
      title: "Explore",
      items: [
        { icon: "🧭", label: "How it works", onClick: () => scrollToId("how") },
        {
          icon: "📊",
          label: "Platform",
          onClick: () => scrollToId("platform"),
        },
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
    { name: "Table bill", meta: "INV-0089 · R1 874.50" },
    { name: "Catering deposit", meta: "INV-0088 · R2 500.00" },
  ];

  const title = "Restaurant Billing & Invoicing Software | GerboAI";
  const description =
    "Create table bills and catering quotes, and send VAT invoices by WhatsApp. Built for African restaurants and food businesses. Free plan available.";
  const url = "https://restaurants.gerboai.com/";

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
            name: "GerboAI for Restaurants",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="rt-page">
        <div className="rt-frame">
          {/* ── Sidebar ── */}
          <aside className="rt-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="rt-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`rt-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="rt-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏽‍🍳</div>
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
          <section className="rt-main" aria-label="Welcome to GerboAI">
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
                  RESTAURANT DASHBOARD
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
                  <span>🍽️</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: rust */}
            <div
              className="rt-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for restaurants
                </h2>
                <p>
                  From dine-in bills to catering quotes, GerboAI handles the
                  paperwork so your kitchen can focus on the food.
                </p>
                <button className="rt-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtKitchen />
            </div>

            {/* Card 2: light */}
            <div className="rt-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Bill a table
                  <br />
                  in under 60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Add menu items and extras, then send a VAT invoice straight to
                  your customer on WhatsApp or email.
                </p>
                <button className="rt-btn accent" onClick={goRegister}>
                  Create a bill
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* How it works */}
            <div className="rt-section" id="how">
              <h2>From order to payment in three steps</h2>
              <div className="rt-grid">
                {steps.map((st, i) => (
                  <div className="rt-tile" key={st.title}>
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

            {/* Platform, filterable */}
            <div className="rt-section" id="platform">
              <h2>Your whole restaurant, one dashboard</h2>
              <div className="rt-tabs">
                {tabs.map((t) => (
                  <button
                    key={t}
                    className={`rt-tab${tab === t ? " active" : ""}`}
                    aria-pressed={tab === t}
                    onClick={() => setTab(t)}
                    style={{ textTransform: "capitalize" }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="rt-grid">
                {visible.map((f) => (
                  <div className="rt-tile" key={f.title}>
                    <span style={{ fontSize: 20, marginBottom: 8 }}>
                      {f.icon}
                    </span>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="rt-section" id="features">
              <h2>Everything your restaurant needs</h2>
              <div className="rt-grid">
                {features.map((f) => (
                  <div className="rt-tile" key={f.title}>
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
            <div className="rt-section" id="pricing">
              <h2>Simple, honest pricing</h2>
              <div className="rt-grid">
                {pricing.map((plan) => (
                  <div
                    className="rt-tile"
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
                      className={`rt-btn ${plan.highlight ? "accent" : "soft"}`}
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
              <div className="rt-section" id="testimonials">
                <h2>What restaurants say</h2>
                <div className="rt-grid">
                  {testimonials.map((t) => (
                    <div className="rt-tile" key={t.name}>
                      <p style={{ flex: 1 }}>"{t.quote}"</p>
                      <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="rt-section" id="faq">
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <details className="rt-faq" key={f.q}>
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
          <aside className="rt-right">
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
              <p className="rt-label">YOUR CUSTOMERS</p>
              <Avatars initials={["TM", "AK", "SN", "JP", "LD", "RB"]} />

              <p className="rt-label">ADD QUICK INVOICE</p>
              <div className="rt-input">
                <input
                  placeholder="Table or customer"
                  aria-label="Table or customer"
                />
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
                  <p className="rt-label">OWNER FEEDBACK</p>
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
              <p className="rt-label">RESTAURANT TEAM</p>
              <Avatars initials={["MK", "DS", "NV", "CJ"]} onAdd={goRegister} />

              <button
                className="rt-btn soft"
                style={{ marginTop: 16 }}
                onClick={goRegister}
              >
                + Add new bill
              </button>

              <p
                style={{ fontSize: 13, fontWeight: 600, margin: "22px 0 10px" }}
              >
                Sample invoices
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                {recent.map((r) => (
                  <div className="rt-row" key={r.meta}>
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
                      🍽️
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
                      className="rt-btn accent"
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
