import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import logotop from "../../assets/img/technology-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#4338CA", // indigo
  accentDark: "#312E81",
  accentLight: "#EEF0FD",
  accentMid: "#D5D8FA",
  page: "#e0e2ee",
  main: "#f8f8fd",
  white: "#ffffff",
  ink: "#0F1024",
  text: "#4B4E6D",
  muted: "#8C8FAA",
  line: "#eaebf4",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .tc-page { min-height:100vh; background:${P.page}; padding:0px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .tc-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; overflow:clip; display:grid; grid-template-columns:220px minmax(0,1fr) 290px; grid-template-rows:minmax(0,1fr); height:min(760px, calc(100vh - 80px)); min-height:620px; box-shadow:0 20px 60px rgba(15,16,36,.14); }
  .tc-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .tc-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .tc-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .tc-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .tc-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .tc-nav:hover, .tc-nav.active { color:${P.accent}; }
  .tc-nav:focus-visible, .tc-btn:focus-visible, .tc-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .tc-nav .ico { width:18px; text-align:center; font-size:14px; }

  .tc-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(15,16,36,.12); padding:14px; text-align:center; }

  .tc-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(15,16,36,.08); overflow:hidden; position:relative; }
  .tc-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .tc-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .tc-section { background:${P.white}; border-radius:12px; padding:24px; margin-bottom:14px; box-shadow:0 2px 8px rgba(15,16,36,.08); scroll-margin-top:12px; }
  .tc-section h2 { font-size:1.2rem; font-weight:500; margin:0 0 16px; }
  .tc-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:10px; }
  .tc-tile { border:1px solid ${P.line}; border-radius:10px; padding:14px; display:flex; flex-direction:column; }
  .tc-tile h3 { font-size:12px; font-weight:600; margin:0 0 4px; }
  .tc-tile p, .tc-tile li { font-size:10.5px; line-height:1.6; color:${P.text}; margin:0; }
  .tc-tile ul { padding-left:16px; margin:10px 0 14px; flex:1; }
  .tc-faq { border-top:1px solid ${P.line}; padding:11px 0; font-size:11.5px; }
  .tc-faq summary { cursor:pointer; font-weight:600; }
  .tc-faq p { color:${P.text}; line-height:1.7; margin:8px 0 0; }

  .tc-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .tc-btn:hover { transform:translateY(-1px); }
  .tc-btn.white { background:${P.white}; color:${P.ink}; }
  .tc-btn.accent { background:${P.accent}; color:${P.white}; }
  .tc-btn.accent:hover { background:${P.accentDark}; }
  .tc-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .tc-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .tc-avatars { display:flex; align-items:center; }
  .tc-avatar { width:26px; height:26px; border-radius:50%; border:2px solid #fff; background:${P.accentMid}; color:${P.accentDark}; font-size:8.5px; font-weight:600; display:grid; place-items:center; margin-left:-6px; }
  .tc-avatar:first-child { margin-left:0; }
  .tc-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .tc-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(15,16,36,.05); }
  .tc-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .tc-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(15,16,36,.1); background:#fff; }

  .tc-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .tc-frame { grid-template-columns:200px minmax(0,1fr); grid-template-rows:none; height:auto; }
    .tc-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
  }
  @media (max-width: 720px) {
    .tc-page { padding:12px; }
    .tc-frame { grid-template-columns:minmax(0,1fr); border-radius:20px; }
    .tc-side { border-right:none; border-bottom:1px solid ${P.line}; padding:18px; }
    .tc-contact { display:none; }
    .tc-side { flex-direction:row; flex-wrap:wrap; gap:6px; }
    .tc-side > img { flex-basis:100%; object-fit:contain; object-position:left; }
    .tc-side > div:not(.tc-contact) { display:contents; }
    .tc-group { display:none; }
    .tc-nav { width:auto; gap:6px; padding:6px 10px; border:1px solid ${P.line}; border-radius:99px; }
    .tc-card { flex-direction:column; align-items:flex-start; }
    .tc-art { align-self:center; }
  }
  @media (prefers-reduced-motion: reduce) { .tc-btn { transition:none; } }
`;

/* ─── Content ─────────────────────────────────────────────────────────── */
const STEPS = [
  {
    icon: "📝",
    title: "Scope & Quote",
    desc: "Send a professional project scope with your rates, milestones, and a deposit request — all in one link. Clients approve and pay the deposit directly. No back-and-forth emails.",
  },
  {
    icon: "🚀",
    title: "Invoice by Milestone",
    desc: "As each project phase wraps, trigger the milestone invoice instantly via email or WhatsApp PDF. Tie delivery of source files or credentials to payment so work is always covered.",
  },
  {
    icon: "💳",
    title: "Get Paid & Deliver",
    desc: "Clients pay via EFT, PayFast, or SnapScan. You're notified immediately and they unlock their deliverables. No more chasing payment before handing over the final build.",
  },
];

const FEATURES = [
  {
    icon: "📦",
    title: "Service Package Builder",
    desc: "Create fixed-price packages for websites, apps, IT support, and consulting. Send a single quote link — clients see exactly what they're paying for.",
  },
  {
    icon: "💰",
    title: "Deposit & Milestone Invoicing",
    desc: "Split any project into a deposit and milestone invoices automatically. Protect yourself from scope creep and improve cash flow across every engagement.",
  },
  {
    icon: "🗓️",
    title: "Project Calendar",
    desc: "See all your active projects, pending quotes, and follow-ups in one view. Never miss a deadline or let a proposal go cold again.",
  },
  {
    icon: "🔗",
    title: "Delivery Link Gating",
    desc: "Link deliverable handover (source files, credentials, staging links) to invoice payment. Clients get access the moment payment clears — no awkward chasing.",
  },
  {
    icon: "📄",
    title: "Project Contracts",
    desc: "Send a professional scope-of-work contract alongside your quote. Clients sign digitally before the deposit is due. Disputes prevented before they start.",
  },
  {
    icon: "📊",
    title: "Business Reports",
    desc: "Monthly revenue, outstanding balances, and revenue per project type. Know your most profitable service lines so you can sell more of them.",
  },
  {
    icon: "🔔",
    title: "Automatic Reminders",
    desc: "Automatically remind clients about unpaid milestones. Polite, professional, and completely hands-off so you can stay focused on the build.",
  },
  {
    icon: "📱",
    title: "Mobile-First",
    desc: "Quote from a client meeting, invoice at go-live, and share deliverables from your phone. Fully responsive — no laptop required.",
  },
  {
    icon: "🧾",
    title: "VAT-Compliant Invoices",
    desc: "Every invoice meets SARS requirements. Toggle VAT on or off per client. Audit-ready from day one.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    desc: "For freelancers and solo tech contractors",
    features: [
      "5 invoices / month",
      "Basic project quotes",
      "Client records",
      "PDF export",
      "Email support",
    ],
    cta: "Get Started Free",
  },
  {
    name: "Builder",
    price: "R299",
    period: "/month",
    desc: "For professional developers & IT consultants",
    highlight: true,
    features: [
      "Unlimited invoices & quotes",
      "Deposit & milestone invoicing",
      "Project contracts (e-sign)",
      "Deliverable gating links",
      "Project calendar",
      "Payment links (EFT, PayFast)",
      "Automatic payment reminders",
    ],
    cta: "Start 14-Day Free Trial",
  },
  {
    name: "Agency",
    price: "R599",
    period: "/month",
    desc: "For tech agencies with multiple team members",
    features: [
      "Everything in Builder",
      "Up to 5 team logins",
      "Multi-project dashboard",
      "Custom branded contracts",
      "Xero / QuickBooks sync",
      "Priority support",
    ],
    cta: "Contact Sales",
  },
];

const FAQS = [
  {
    q: "Is GerboAI built specifically for tech businesses?",
    a: "Yes. The service package builder, deposit/milestone split invoicing, project contracts, and deliverable gating links are designed around how tech businesses manage projects — not adapted from generic small business software.",
  },
  {
    q: "How does deliverable gating work?",
    a: "You paste your delivery link (source files on Google Drive, staging credentials, Dropbox, or anywhere else) into the invoice. The client only sees the active link once their invoice is marked as paid. It's automatic and completely hands-off.",
  },
  {
    q: "Can I collect deposits before starting a project?",
    a: "Yes. The Builder plan lets you split any project into a deposit invoice and milestone invoices. Send the deposit quote when the client approves the scope, then trigger milestone invoices as each phase completes.",
  },
  {
    q: "Do clients need to sign a contract?",
    a: "Yes — the Builder plan includes digital project contracts. Clients sign before the deposit is due. Your signed contract and invoice are stored together on every project.",
  },
  {
    q: "Is GerboAI really free?",
    a: "Yes — the Starter plan is free forever with 5 invoices per month and no credit card required. Upgrade to Builder when you need unlimited invoicing, milestone splitting, contracts, and deliverable gating.",
  },
  {
    q: "Can I manage multiple developers or consultants in my agency?",
    a: "Yes. The Agency plan supports up to 5 team logins, each with their own projects and invoices. You see everything from one dashboard while your team works independently.",
  },
];

// Add real customer quotes here: { quote, name, role }. Hidden while empty.
const TESTIMONIALS = [];

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Avatars({ initials, onAdd }) {
  return (
    <div className="tc-avatars">
      {initials.map((n) => (
        <span key={n} className="tc-avatar" aria-hidden="true">
          {n}
        </span>
      ))}
      {onAdd && (
        <button className="tc-plus" onClick={onAdd} aria-label="Add">
          +
        </button>
      )}
    </div>
  );
}

/* Art for the indigo card: laptop, rocket, phone + developer */
function ArtTech() {
  const item = (emoji, left, top, size) => (
    <span style={{ position: "absolute", left, top, fontSize: size }}>
      {emoji}
    </span>
  );
  return (
    <div className="tc-art" aria-hidden="true">
      {item("💻", 0, 40, 50)}
      {item("🧑🏽‍💻", 72, 16, 64)}
      {item("🚀", 150, 48, 52)}
      {item("📱", 188, 8, 30)}
    </div>
  );
}

/* Art for the light card: phone with project invoice */
function ArtPhone() {
  return (
    <div className="tc-art" aria-hidden="true" style={{ width: 200 }}>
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
          boxShadow: "0 12px 24px rgba(49,46,129,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>INV-0053 · Project</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R37 950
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
    localStorage.setItem("pendingDashboardId", "technology");
    navigate("/register?industry=technology");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "🧾", label: "Quotes & invoices", onClick: goRegister },
        { icon: "🗓️", label: "Projects", onClick: goRegister },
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
    { name: "Corporate website project", meta: "INV-0053 · R37 950.00" },
    { name: "IT support retainer", meta: "INV-0052 · R5 175.00" },
  ];

  const title = "Quoting & Invoicing Software for Tech Businesses | GerboAI";
  const description =
    "Quote projects, collect deposits and invoice by milestone. Built for African developers, IT consultants and tech agencies. Free plan available.";
  const url = "https://technology.gerboai.com/";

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
            name: "GerboAI for Technology",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
          })}
        </script>
      </Helmet>

      <style>{css}</style>

      <main className="tc-page">
        <div className="tc-frame">
          {/* ── Sidebar ── */}
          <aside className="tc-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            {nav.map((g) => (
              <div key={g.title}>
                <p className="tc-group">{g.title}</p>
                {g.items.map((it) => (
                  <button
                    key={it.label}
                    className={`tc-nav${it.active ? " active" : ""}`}
                    onClick={it.onClick}
                  >
                    <span className="ico">{it.icon}</span>
                    {it.label}
                  </button>
                ))}
              </div>
            ))}

            <div className="tc-contact">
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏽‍💻</div>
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
          <section className="tc-main" aria-label="Welcome to GerboAI">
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
                  PROJECT DASHBOARD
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
                  <span>🚀</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: indigo */}
            <div
              className="tc-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for tech
                </h2>
                <p>
                  Quote your projects, collect deposits and get paid faster.
                  Built for African developers, IT consultants and agencies.
                </p>
                <button className="tc-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtTech />
            </div>

            {/* Card 2: light */}
            <div className="tc-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Quote a project
                  <br />
                  in under 60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Set your scope, rates and milestones, then request a deposit
                  before the work starts.
                </p>
                <button className="tc-btn accent" onClick={goRegister}>
                  Create a quote
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* How it works */}
            <div className="tc-section" id="how">
              <h2>Scope, build, deliver, repeat</h2>
              <div className="tc-grid">
                {steps.map((st, i) => (
                  <div className="tc-tile" key={st.title}>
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
            <div className="tc-section" id="features">
              <h2>Every tool your tech business needs</h2>
              <div className="tc-grid">
                {features.map((f) => (
                  <div className="tc-tile" key={f.title}>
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
            <div className="tc-section" id="pricing">
              <h2>Simple, honest pricing</h2>
              <div className="tc-grid">
                {pricing.map((plan) => (
                  <div
                    className="tc-tile"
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
                      className={`tc-btn ${plan.highlight ? "accent" : "soft"}`}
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
              <div className="tc-section" id="testimonials">
                <h2>What tech businesses say</h2>
                <div className="tc-grid">
                  {testimonials.map((t) => (
                    <div className="tc-tile" key={t.name}>
                      <p style={{ flex: 1 }}>"{t.quote}"</p>
                      <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                      <p>{t.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="tc-section" id="faq">
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <details className="tc-faq" key={f.q}>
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
          <aside className="tc-right">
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
              <p className="tc-label">YOUR CLIENTS</p>
              <Avatars initials={["TM", "AK", "SN", "JP", "LD", "RB"]} />

              <p className="tc-label">ADD QUICK INVOICE</p>
              <div className="tc-input">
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
                  <p className="tc-label">CLIENT FEEDBACK</p>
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
              <p className="tc-label">PROJECT TEAM</p>
              <Avatars initials={["MK", "DS", "NV", "CJ"]} onAdd={goRegister} />

              <button
                className="tc-btn soft"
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
                  <div className="tc-row" key={r.meta}>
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
                      💻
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
                      className="tc-btn accent"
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
