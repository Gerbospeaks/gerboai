import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import logotop from "../../assets/img/pestcontrol-logo-top.png";

/* ─── Pest control content (hard-coded; this page has no industry config) ─── */
const config = {
  label: "Pest Control",
  headline: "Quote your jobs. Get paid faster. Run your pest control business.",
  subheadline:
    "GerboAI is purpose-built for SA pest control and fumigation contractors. Send professional job sheets, track chemical usage per treatment, and get paid on-site in under 60 seconds.",
  cta: "Start Free",
  steps: [
    {
      title: "Log the job",
      desc: "Record property type, infestation details, chemicals used and dosage rates on-site from your phone. Every job sheet is audit-ready from the moment you create it.",
    },
    {
      title: "Send the invoice",
      desc: "One tap sends a VAT-compliant invoice via email, SMS or WhatsApp PDF, with your chemical certificate attached. Clients get it while you're still packing up.",
    },
    {
      title: "Get paid instantly",
      desc: "Clients pay via EFT, PayFast or SnapScan. You get notified immediately. No more end-of-month cash flow headaches.",
    },
  ],
  features: [
    {
      icon: "📋",
      title: "Digital job sheets",
      desc: "Log property address, pest type, chemicals used, dosage and technician on every job, from your phone. Searchable and audit-ready.",
    },
    {
      icon: "🧪",
      title: "Chemical usage tracking",
      desc: "Record product names, batch numbers, dilution rates and application method per treatment. Stay ready for DFFE inspections without the paperwork.",
    },
    {
      icon: "🗂️",
      title: "Client records",
      desc: "Full history of every client, property and treatment in one place. Pull up past job details when a client books a return visit.",
    },
    {
      icon: "💳",
      title: "Instant payments",
      desc: "Accept EFT, PayFast or SnapScan with payment links on every invoice. Clients pay the moment they receive the WhatsApp PDF.",
    },
    {
      icon: "🔁",
      title: "Service contracts",
      desc: "Set up recurring treatment schedules for commercial clients, with reminders before each visit so you never miss a renewal.",
    },
    {
      icon: "📊",
      title: "Business reports",
      desc: "Monthly revenue, outstanding invoices and job profitability at a glance. Know what each technician brought in this week.",
    },
  ],
  testimonials: [
    {
      quote:
        "I used to hand-write job sheets and invoice at the end of the week. Now I send the invoice before I've even loaded my gear back in the van. Clients love how professional it looks.",
      name: "Sipho Nkosi",
      role: "Nkosi Pest Solutions, Cape Town",
      avatar: "SN",
    },
    {
      quote:
        "The chemical tracking alone changed everything for me. I had a DFFE audit last year and walked in with every batch number and dosage rate documented. The inspector was shocked.",
      name: "Anette van Rooyen",
      role: "BugBusters, Pretoria",
      avatar: "AV",
    },
    {
      quote:
        "My overdue invoices dropped by 65% in the first month. Sending a WhatsApp PDF with a payment link makes it impossible for clients to say they didn't get it.",
      name: "Thabo Khoza",
      role: "Khoza Fumigation Co., Durban",
      avatar: "TK",
    },
  ],
  stats: [
    ["500+", "Active operators"],
    ["R 18M+", "Quoted monthly"],
    ["4.9/5", "App store rating"],
    ["65%", "Faster payments"],
  ],
  pricing: [
    { name: "Starter", price: "Free", period: " forever" },
    { name: "Operator", price: "R299", period: "/month", highlight: true },
    { name: "Company", price: "R599", period: "/month" },
  ],
  faqs: [
    {
      q: "Is GerboAI built specifically for pest control businesses?",
      a: "Yes. The job sheet fields (chemical name, batch number, dosage rate, pest type and application method) are designed around how pest control operators actually work. It's not generic invoicing software adapted for the industry.",
    },
    {
      q: "Can I use it on-site from my phone?",
      a: "Absolutely. GerboAI is fully mobile-responsive. You can complete a job sheet and send the invoice while still at the client's property.",
    },
    {
      q: "Does it help with DFFE compliance and SANS 10199?",
      a: "Yes. Every job sheet captures the fields required for regulatory compliance, including chemical product name, batch number, dilution rate and application method. Your records are searchable and exportable for any audit.",
    },
    {
      q: "Is GerboAI really free?",
      a: "Yes. The Starter plan is free forever and includes 5 job sheets per month. No credit card required. Upgrade to the Operator or Company plan when you're ready for unlimited invoicing and advanced features.",
    },
    {
      q: "Can I manage multiple technicians?",
      a: "Yes. The Company plan supports up to 5 technician logins, each with their own job sheet access and permissions. You see everything from one dashboard while your team works independently in the field.",
    },
    {
      q: "Can I set up recurring service contracts?",
      a: "Yes. The Operator plan includes recurring treatment scheduling. Set the treatment frequency, and GerboAI reminds both you and your client before each scheduled visit.",
    },
  ],
};

/* ─── Tokens (taken from the reference dashboard) ───────────────────────── */
const P = {
  purple: "#7B52F0",
  purpleDark: "#5B34D6",
  lilac: "#EEE7FF",
  lilacSoft: "#F6F2FF",
  page: "#D9DEE8",
  line: "#EDEAF3",
  text: "#14111F",
  muted: "#7A7690",
  white: "#FFFFFF",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .gl * { box-sizing: border-box; font-family: 'Poppins', sans-serif; }
  .gl button { font-family: 'Poppins', sans-serif; }
  .gl button:focus-visible, .gl input:focus-visible {
    outline: 2px solid ${P.purple}; outline-offset: 2px;
  }

  .gl-page { min-height: 100vh; background: ${P.page}; padding: 40px 24px; }
  .gl-window {
    max-width: 1180px; margin: 0 auto; background: ${P.white};
    border-radius: 28px; overflow: hidden;
    display: grid; grid-template-columns: 220px minmax(0, 1fr) 290px;
    box-shadow: 0 24px 60px rgba(30, 27, 60, .12);
  }

  /* sidebar */
  .gl-side { padding: 28px 20px; border-right: 1px solid ${P.line}; display: flex; flex-direction: column; }
  .gl-group { margin: 22px 0 0; padding: 0 0 14px; border-bottom: 1px solid ${P.line}; }
  .gl-group:last-of-type { border-bottom: none; }
  .gl-group h4 { margin: 0 0 8px 8px; font-size: 11px; font-weight: 500; color: ${P.muted}; }
  .gl-nav {
    width: 100%; display: flex; align-items: center; gap: 12px;
    background: none; border: none; border-radius: 10px; cursor: pointer;
    padding: 9px 8px; font-size: 12.5px; font-weight: 500; color: ${P.text}; text-align: left;
    transition: background .15s;
  }
  .gl-nav:hover { background: ${P.lilacSoft}; }
  .gl-nav.on { background: ${P.lilac}; color: ${P.purpleDark}; }
  .gl-ico {
    width: 26px; height: 26px; border-radius: 8px; background: ${P.lilacSoft};
    display: grid; place-items: center; font-size: 13px; flex-shrink: 0;
  }
  .gl-promo {
    margin-top: auto; border-radius: 16px; background: ${P.white};
    box-shadow: 0 8px 24px rgba(30, 27, 60, .12); padding: 16px 14px; text-align: center;
  }
  .gl-promo p { margin: 8px 0 10px; font-size: 11.5px; line-height: 1.5; color: ${P.muted}; }
  .gl-promo button {
    background: none; border: none; color: ${P.purple}; font-weight: 600; font-size: 12px; cursor: pointer;
  }

  /* main */
  .gl-main { padding: 22px 28px 28px; background: #FBFAFE; min-width: 0; }
  .gl-search {
    display: flex; align-items: center; gap: 10px; color: ${P.muted}; font-size: 12px;
    padding-bottom: 16px; margin-bottom: 14px;
  }
  .gl-search input {
    border: none; background: none; font-size: 12px; color: ${P.text}; width: 100%; outline-offset: 4px;
  }
  .gl-crumb { font-size: 10px; font-weight: 600; color: ${P.text}; margin: 0; }
  .gl-title { font-size: 26px; font-weight: 600; margin: 2px 0 18px; color: ${P.text}; }

  .gl-card { border-radius: 14px; padding: 30px 32px; margin-bottom: 16px; box-shadow: 0 4px 14px rgba(30, 27, 60, .10); position: relative; overflow: hidden; }
  .gl-hero { background: ${P.purple}; color: #fff; display: grid; grid-template-columns: 1.1fr .9fr; gap: 20px; align-items: center; min-height: 250px; }
  .gl-hero h1 { font-size: clamp(24px, 3vw, 32px); font-weight: 600; line-height: 1.25; margin: 0 0 14px; }
  .gl-hero p { font-size: 12.5px; line-height: 1.65; margin: 0 0 22px; color: rgba(255,255,255,.88); max-width: 360px; }
  .gl-btn-white {
    background: #fff; color: ${P.text}; border: none; border-radius: 8px; padding: 11px 22px;
    font-size: 12.5px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,.12);
    transition: transform .15s;
  }
  .gl-btn-white:hover { transform: translateY(-1px); }
  .gl-btn-purple {
    background: ${P.purple}; color: #fff; border: none; border-radius: 8px; padding: 11px 22px;
    font-size: 12.5px; font-weight: 600; cursor: pointer; transition: background .15s;
  }
  .gl-btn-purple:hover { background: ${P.purpleDark}; }

  /* hero art */
  .gl-art { position: relative; height: 210px; }
  .gl-tree { position: absolute; border-radius: 50%; background: linear-gradient(160deg, #A98BFF, #7A52EA); }
  .gl-float {
    position: absolute; background: #fff; color: ${P.text}; border-radius: 14px; padding: 12px 14px;
    box-shadow: 0 14px 30px rgba(20, 10, 60, .28); font-size: 11px; line-height: 1.5;
  }
  .gl-float b { display: block; font-size: 13px; font-weight: 600; }
  .gl-pill { display: inline-block; background: #E4F7EC; color: #1E8F55; border-radius: 99px; padding: 2px 9px; font-size: 10px; font-weight: 600; margin-top: 4px; }

  /* steps */
  .gl-steps { background: ${P.lilac}; display: grid; grid-template-columns: 1.1fr .9fr; gap: 20px; align-items: center; }
  .gl-steps h2 { font-size: clamp(22px, 2.6vw, 28px); font-weight: 600; line-height: 1.25; margin: 0 0 16px; }
  .gl-step { display: flex; gap: 12px; margin-bottom: 12px; font-size: 12.5px; line-height: 1.55; color: #3F3A57; }
  .gl-step span.n {
    width: 24px; height: 24px; border-radius: 50%; background: ${P.purple}; color: #fff;
    display: grid; place-items: center; font-size: 11px; font-weight: 600; flex-shrink: 0; margin-top: 1px;
  }
  .gl-step strong { color: ${P.text}; font-weight: 600; }
  .gl-phone {
    width: 170px; margin: 0 auto; background: ${P.purple}; border-radius: 22px; padding: 18px 16px 16px;
    color: #fff; text-align: center; box-shadow: 0 18px 36px rgba(91, 52, 214, .35);
  }
  .gl-phone small { font-size: 10px; opacity: .8; }
  .gl-phone .amt { font-size: 28px; font-weight: 600; margin: 4px 0 10px; }
  .gl-phone .row { background: rgba(255,255,255,.16); border-radius: 10px; padding: 7px 10px; font-size: 10.5px; display: flex; justify-content: space-between; margin-bottom: 6px; }

  /* features + faq */
  .gl-feat { background: #fff; border: 1px solid ${P.line}; }
  .gl-feat h2 { font-size: 22px; font-weight: 600; margin: 0 0 18px; }
  .gl-feat-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 22px; }
  .gl-feat-item { display: flex; gap: 12px; }
  .gl-feat-item h3 { margin: 0 0 2px; font-size: 13px; font-weight: 600; }
  .gl-feat-item p { margin: 0; font-size: 12px; line-height: 1.55; color: ${P.muted}; }
  .gl-faq { margin-top: 22px; border-top: 1px solid ${P.line}; padding-top: 6px; }
  .gl-faq button {
    width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 12px;
    background: none; border: none; padding: 12px 0; font-size: 13px; font-weight: 500; color: ${P.text};
    text-align: left; cursor: pointer; border-bottom: 1px solid ${P.line};
  }
  .gl-faq p { margin: 0; padding: 10px 0 12px; font-size: 12px; line-height: 1.65; color: ${P.muted}; border-bottom: 1px solid ${P.line}; }

  /* right rail */
  .gl-rail { padding: 22px 22px 26px; border-left: 1px solid ${P.line}; min-width: 0; }
  .gl-rail-top { display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-bottom: 18px; }
  .gl-ghost {
    background: none; border: 1px solid ${P.line}; border-radius: 8px; padding: 7px 14px;
    font-size: 11.5px; font-weight: 500; color: ${P.text}; cursor: pointer;
  }
  .gl-ghost:hover { border-color: ${P.purple}; color: ${P.purple}; }
  .gl-label { font-size: 9.5px; font-weight: 600; color: ${P.muted}; margin: 18px 0 8px; }
  .gl-avatars { display: flex; }
  .gl-av {
    width: 26px; height: 26px; border-radius: 50%; border: 2px solid #fff; margin-left: -6px;
    display: grid; place-items: center; font-size: 9px; font-weight: 600; color: #fff;
  }
  .gl-av:first-child { margin-left: 0; }
  .gl-task { display: flex; align-items: center; border: 1px solid ${P.line}; border-radius: 10px; padding: 4px 4px 4px 12px; background: #fff; }
  .gl-task input { flex: 1; min-width: 0; border: none; background: none; font-size: 12px; padding: 8px 0; color: ${P.text}; outline-offset: 4px; }
  .gl-task button { background: none; border: none; cursor: pointer; color: ${P.purple}; font-size: 16px; padding: 6px 10px; }
  .gl-quote { display: flex; align-items: center; gap: 12px; margin-top: 4px; min-height: 120px; }
  .gl-quote q { font-size: 13.5px; font-weight: 600; line-height: 1.4; quotes: none; display: block; }
  .gl-quote small { display: block; margin-top: 8px; font-size: 10.5px; color: ${P.muted}; font-weight: 400; }
  .gl-quote-badge { width: 54px; height: 54px; border-radius: 50%; background: ${P.lilac}; display: grid; place-items: center; font-weight: 600; color: ${P.purpleDark}; font-size: 15px; flex-shrink: 0; }
  .gl-dots { display: flex; gap: 6px; justify-content: center; margin: 4px 0 0; }
  .gl-dots button { width: 7px; height: 7px; border-radius: 50%; border: none; background: #CFC8E6; padding: 0; cursor: pointer; }
  .gl-dots button.on { background: ${P.purple}; }
  .gl-add {
    width: 100%; border: none; border-radius: 10px; background: ${P.lilac}; color: ${P.purpleDark};
    font-size: 12px; font-weight: 600; padding: 12px; cursor: pointer; margin-top: 16px;
  }
  .gl-add:hover { background: #E3D8FF; }
  .gl-plan {
    display: flex; align-items: center; gap: 10px; background: #fff; border-radius: 12px; padding: 10px 12px;
    box-shadow: 0 6px 18px rgba(30, 27, 60, .10); margin-bottom: 10px;
  }
  .gl-plan.hot { box-shadow: 0 0 0 1.5px ${P.purple}, 0 6px 18px rgba(123, 82, 240, .18); }
  .gl-plan-ico { width: 32px; height: 32px; border-radius: 50%; background: ${P.lilac}; display: grid; place-items: center; font-size: 13px; flex-shrink: 0; }
  .gl-plan b { display: block; font-size: 11.5px; font-weight: 600; }
  .gl-plan small { font-size: 10px; color: ${P.muted}; }
  .gl-plan button { margin-left: auto; background: ${P.purple}; color: #fff; border: none; border-radius: 6px; padding: 6px 12px; font-size: 10.5px; font-weight: 600; cursor: pointer; }

  .gl-foot { max-width: 1180px; margin: 16px auto 0; text-align: center; font-size: 11.5px; color: #6C7385; }

  @media (max-width: 1060px) {
    .gl-window { grid-template-columns: 200px minmax(0, 1fr); }
    .gl-rail { grid-column: 1 / -1; border-left: none; border-top: 1px solid ${P.line}; }
  }
  @media (max-width: 760px) {
    .gl-page { padding: 14px; }
    .gl-window { grid-template-columns: 1fr; border-radius: 22px; }
    .gl-side { border-right: none; border-bottom: 1px solid ${P.line}; padding: 18px 16px; }
    .gl-groups, .gl-promo { display: none; }
    .gl-main { padding: 18px 16px 22px; }
    .gl-hero, .gl-steps { grid-template-columns: 1fr; padding: 24px 22px; }
    .gl-art { height: 190px; }
    .gl-feat-grid { grid-template-columns: 1fr; }
    .gl-rail { padding: 20px 16px 24px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .gl * { transition: none !important; }
  }
`;

/* ─── Fallback content (used when the industry config leaves a field out) ─ */
const FALLBACK_STEPS = [
  {
    title: "Log the job",
    desc: "Record the property, pest and chemicals used, then add labour.",
  },
  {
    title: "Send the invoice",
    desc: "Email it or share a PDF on WhatsApp. The customer gets it the moment the job is done.",
  },
  {
    title: "Get paid",
    desc: "Clients pay by EFT or card. You get a notification when the money lands.",
  },
];

const AV_COLORS = [
  "#7B52F0",
  "#F0845C",
  "#2FA37A",
  "#E0527E",
  "#3E8BE0",
  "#C29A2B",
];

/* ─── Small helpers ─────────────────────────────────────────────────────── */
function Avatar({ label, i }) {
  return (
    <span
      className="gl-av"
      style={{ background: AV_COLORS[i % AV_COLORS.length] }}
    >
      {label}
    </span>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */
export default function PestControlLanding() {
  const navigate = useNavigate();
  const subdomain = "pestcontrol";

  const [quote, setQuote] = useState(0);
  const [faqOpen, setFaqOpen] = useState(null);
  const [task, setTask] = useState("");

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "pestcontrol");
    navigate("/register?industry=pestcontrol");
  };

  const features = (config.features || []).slice(0, 6);
  const testimonials = config.testimonials || [];
  const faqs = (config.faqs || []).slice(0, 3);
  const plans = config.pricing || [];
  const steps = config.steps || FALLBACK_STEPS;

  // rotate the quote slowly; clicking a dot also changes it
  useEffect(() => {
    if (testimonials.length < 2) return;
    const t = setInterval(
      () => setQuote((q) => (q + 1) % testimonials.length),
      7000,
    );
    return () => clearInterval(t);
  }, [testimonials.length]);

  const activeQuote = testimonials[quote];
  const title =
    config.metaTitle ||
    "Invoicing Software for Pest Control & Fumigation Businesses | GerboAI";
  const desc =
    config.metaDescription ||
    "Create digital job sheets, track chemical usage per treatment, and send VAT-compliant invoices in under 60 seconds. Built for African pest control and fumigation contractors. Free plan available, no credit card required.";
  const url = `https://${subdomain}.gerboai.com/`;

  const onTask = (e) => {
    e.preventDefault();
    goRegister();
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={url} />
        <meta property="og:site_name" content="GerboAI" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${url}og-image.jpg`} />
        <meta property="og:locale" content="en_ZA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={desc} />
        <meta name="twitter:image" content={`${url}og-image.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: `GerboAI for ${config.label}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            ...(config.ratingValue && config.ratingCount
              ? {
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: config.ratingValue,
                    ratingCount: config.ratingCount,
                  },
                }
              : {}),
          })}
        </script>
        {config.faqs?.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: config.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            })}
          </script>
        )}
      </Helmet>

      <style>{css}</style>

      <div className="gl gl-page">
        <section className="gl-window" id="top">
          {/* ───────── Sidebar ───────── */}
          <aside className="gl-side">
            <img
              src={logotop}
              alt="GerboAI"
              style={{ width: 130, maxWidth: "100%" }}
            />

            <div className="gl-groups">
              <div className="gl-group">
                <h4>General</h4>
                <button className="gl-nav on" onClick={goRegister}>
                  <span className="gl-ico">🏠</span>Dashboard
                </button>
                <button className="gl-nav" onClick={goRegister}>
                  <span className="gl-ico">📋</span>Job sheets
                </button>
              </div>
              <div className="gl-group">
                <h4>Operations</h4>
                <button className="gl-nav" onClick={goRegister}>
                  <span className="gl-ico">📝</span>Quotes
                </button>
                <button className="gl-nav" onClick={goRegister}>
                  <span className="gl-ico">🧪</span>Chemicals
                </button>
              </div>
              <div className="gl-group">
                <h4>Money</h4>
                <button className="gl-nav" onClick={goRegister}>
                  <span className="gl-ico">👤</span>Clients
                </button>
                <button className="gl-nav" onClick={goRegister}>
                  <span className="gl-ico">🧾</span>Invoices
                </button>
                <button className="gl-nav" onClick={goRegister}>
                  <span className="gl-ico">💳</span>Payments
                </button>
              </div>
            </div>

            <div className="gl-promo">
              <div style={{ fontSize: 30 }}>🐛</div>
              <p>Free plan available. No credit card needed.</p>
              <button onClick={goRegister}>Create account ›</button>
            </div>
          </aside>

          {/* ───────── Main ───────── */}
          <main className="gl-main">
            <div className="gl-search">
              <span aria-hidden="true">🔍</span>
              <input
                type="text"
                placeholder="Search job sheets, clients or invoices"
                aria-label="Search"
                onFocus={goRegister}
                readOnly
              />
            </div>

            <p className="gl-crumb">Operator's dashboard</p>
            <p className="gl-title">Dashboard</p>

            {/* Banner 1: hero */}
            <div className="gl-card gl-hero">
              <div>
                <h1>
                  {config.headline || "Quote your jobs and get paid faster"}
                </h1>
                <p>
                  {config.subheadline ||
                    "Send job sheets, track chemical usage and get paid on-site in under 60 seconds."}
                </p>
                <button className="gl-btn-white" onClick={goRegister}>
                  {config.cta || "Start Now"}
                </button>
              </div>
              <div className="gl-art" aria-hidden="true">
                <span
                  className="gl-tree"
                  style={{ width: 54, height: 120, left: 4, bottom: 10 }}
                />
                <span
                  className="gl-tree"
                  style={{
                    width: 36,
                    height: 80,
                    left: 52,
                    bottom: 4,
                    opacity: 0.8,
                  }}
                />
                <span
                  className="gl-tree"
                  style={{
                    width: 40,
                    height: 90,
                    right: 4,
                    bottom: 8,
                    opacity: 0.85,
                  }}
                />
                <div
                  className="gl-float"
                  style={{ left: "18%", top: 6, width: 150 }}
                >
                  <b>Fumigation, 3-bed home</b>
                  Technician on site 08:00
                  <br />
                  <span className="gl-pill">Scheduled</span>
                </div>
                <div
                  className="gl-float"
                  style={{ right: "4%", bottom: 14, width: 140 }}
                >
                  <b>R 4,850</b>
                  Invoice #1042
                  <br />
                  <span className="gl-pill">Paid</span>
                </div>
              </div>
            </div>

            {/* Banner 2: how it works */}
            <div className="gl-card gl-steps">
              <div>
                <h2>Invoice and close in 60 seconds</h2>
                {steps.map((s, i) => (
                  <div className="gl-step" key={i}>
                    <span className="n">{i + 1}</span>
                    <div>
                      <strong>{s.title}.</strong> {s.desc}
                    </div>
                  </div>
                ))}
                <button
                  className="gl-btn-purple"
                  onClick={goRegister}
                  style={{ marginTop: 8 }}
                >
                  Start now
                </button>
              </div>
              <div className="gl-phone" aria-hidden="true">
                <small>Invoice #1042</small>
                <div className="amt">R 4,850</div>
                <div className="row">
                  <span>Treatment</span>
                  <span>R 2,600</span>
                </div>
                <div className="row">
                  <span>Chemicals</span>
                  <span>R 2,250</span>
                </div>
                <div
                  className="row"
                  style={{
                    background: "#fff",
                    color: P.purpleDark,
                    fontWeight: 600,
                  }}
                >
                  <span>Paid by card</span>
                  <span>✓</span>
                </div>
              </div>
            </div>

            {/* Banner 3: features + FAQ */}
            <div className="gl-card gl-feat">
              <h2>Every tool your pest control business needs</h2>
              <div className="gl-feat-grid">
                {features.map((f, i) => (
                  <div className="gl-feat-item" key={i}>
                    <span
                      className="gl-ico"
                      style={{ width: 36, height: 36, fontSize: 17 }}
                    >
                      {f.icon}
                    </span>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {faqs.length > 0 && (
                <div className="gl-faq">
                  {faqs.map((f, i) => (
                    <div key={i}>
                      <button
                        onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                        aria-expanded={faqOpen === i}
                      >
                        {f.q}
                        <span style={{ color: P.purple, fontSize: 16 }}>
                          {faqOpen === i ? "−" : "+"}
                        </span>
                      </button>
                      {faqOpen === i && <p>{f.a}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </main>

          {/* ───────── Right rail ───────── */}
          <aside className="gl-rail">
            <div className="gl-rail-top">
              <button className="gl-ghost" onClick={goLogin}>
                Sign in
              </button>
            </div>

            {testimonials.length > 0 && (
              <>
                <p className="gl-label" style={{ marginTop: 0 }}>
                  Our operators
                </p>
                <div className="gl-avatars">
                  {testimonials.slice(0, 6).map((t, i) => (
                    <Avatar key={i} label={t.avatar} i={i} />
                  ))}
                </div>
              </>
            )}

            <p className="gl-label">Add a quick task</p>
            <form className="gl-task" onSubmit={onTask}>
              <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter your business name"
                aria-label="Your business name"
              />
              <button type="submit" aria-label="Get started">
                ➤
              </button>
            </form>

            {activeQuote && (
              <>
                <p className="gl-label">What owners say</p>
                <div className="gl-quote">
                  <span className="gl-quote-badge">{activeQuote.avatar}</span>
                  <q>
                    {activeQuote.quote}
                    <small>
                      {activeQuote.name}, {activeQuote.role}
                    </small>
                  </q>
                </div>
                <div className="gl-dots">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      className={i === quote ? "on" : ""}
                      onClick={() => setQuote(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}

            {config.stats && (
              <>
                <p className="gl-label">In numbers</p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  {config.stats.slice(0, 4).map(([v, l], i) => (
                    <div
                      key={i}
                      style={{
                        background: P.lilacSoft,
                        borderRadius: 10,
                        padding: "10px 12px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 600,
                          color: P.purpleDark,
                        }}
                      >
                        {v}
                      </div>
                      <div style={{ fontSize: 10, color: P.muted }}>{l}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <button className="gl-add" onClick={goRegister}>
              + Start free
            </button>

            {plans.length > 0 && (
              <>
                <p
                  className="gl-label"
                  style={{ marginTop: 22, fontSize: 13, color: P.text }}
                >
                  Plans
                </p>
                {plans.map((p, i) => (
                  <div
                    className={`gl-plan${p.highlight ? " hot" : ""}`}
                    key={i}
                  >
                    <span className="gl-plan-ico">
                      {p.highlight ? "⭐" : "🏷️"}
                    </span>
                    <div>
                      <b>{p.name}</b>
                      <small>
                        {p.price}
                        {p.period}
                      </small>
                    </div>
                    <button onClick={goRegister}>Choose</button>
                  </div>
                ))}
              </>
            )}
          </aside>
        </section>

        <p className="gl-foot">
          © {new Date().getFullYear()} GerboAI. Proudly African.
        </p>
      </div>
    </>
  );
}
