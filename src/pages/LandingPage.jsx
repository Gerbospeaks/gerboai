import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import HeroInvoiceOverlay from "./HeroInvoiceOverlay";
import IndustryPickerModal from "../components/IndustryPickerModal";
import { useIndustryPicker } from "../hooks/useIndustryPicker";
import CookieConsent from "../components/CookieConsent";
import { css } from "./landingPageStyles";
import google from "../assets/google-play.png";
import appStore from "../assets/app-store.png";
import CallAnswering, { callAnsweringCss } from "./CallAnswering";
import {
  Zap,
  TrendingUp,
  Layers,
  ArrowRight,
  CheckCircle,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  MessageSquare,
  Repeat,
  AlignLeft,
} from "lucide-react";
import logo from "../assets/img/solidlogo.png";
import instagram from "../assets/images/instagram.png";
import facebook from "../assets/images/facebook.png";
import twitter from "../assets/images/twitter.png";
import { useCurrency as useAppCurrency } from "../contexts/CurrencyContext";

/* ─── Data (module-level so it isn't rebuilt on every render) ─────────────── */
const FEATURES = [
  {
    icon: <Zap size={20} />,
    title: "Documents in seconds",
    desc: "Invoices, quotes, bookings, reports and purchase orders — created and sent in a few clicks, not hours.",
  },
  {
    icon: <TrendingUp size={20} />,
    title: "Get paid faster",
    desc: "Automated reminders and online payment links keep money moving, so you spend less time chasing clients.",
  },
  {
    icon: <Layers size={20} />,
    title: "Built for your trade",
    desc: "Templates for 26 industries, from mechanics and electricians to healthcare and education — one platform.",
  },
];
const AI_DEMOS = [
  {
    prompt: "Invoice Thabo for 5hrs bookkeeping at R650/hr",
    client: "Thabo Mokoena",
    note: "Client details loaded from your contacts",
    lines: [{ d: "Bookkeeping", q: 5, r: 650 }],
  },
  {
    prompt: "Quote for annual financial statements, R9,500 flat",
    client: "New client",
    note: "Saved to your clients when you hit Save",
    lines: [{ d: "Annual financial statements", q: 1, r: 9500 }],
  },
  {
    prompt: "Repeat last invoice",
    client: "Sipho Dlamini",
    note: "Copied from your most recent invoice",
    lines: [{ d: "Monthly retainer", q: 1, r: 5500 }],
  },
];

const AI_STEPS = [
  {
    icon: <MessageSquare size={20} />,
    title: "Say what you did",
    desc: "Type it the way you'd text a friend: who, what, and how much. No forms, no rows.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Watch it build",
    desc: "GerboAI AI fills in the client, line items and VAT on a live preview as you type.",
  },
  {
    icon: <Repeat size={20} />,
    title: "Save and send",
    desc: "Check the numbers, save it, and download the PDF. Repeat clients take one line.",
  },
];

const fmtR = (n) =>
  "R" +
  n.toLocaleString("en-ZA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const MARKET = [
  {
    emoji: "🔧",
    title: "Mechanical",
    desc: "Fleet servicing, diagnostics, engine rebuilds and roadworthy inspections.",
    count: 2,
  },
  {
    emoji: "⚡",
    title: "Electrical",
    desc: "COC-certified electricians for residential, commercial and solar wiring.",
    count: 2,
  },
  {
    emoji: "🚿",
    title: "Plumbing",
    desc: "24/7 emergency callouts, leak detection and full bathroom renovations.",
    count: 1,
  },
  {
    emoji: "🏗️",
    title: "Construction",
    desc: "CIDB-accredited contractors for new builds, renovations and extensions.",
    count: 1,
  },
  {
    emoji: "❄️",
    title: "HVAC",
    desc: "Commercial and industrial HVAC installation, servicing and repairs.",
    count: 1,
  },
  {
    emoji: "🔒",
    title: "Security",
    desc: "PSiRA-registered armed response, site guarding and CCTV solutions.",
    count: 1,
  },
];

const TESTIMONIALS = [
  {
    name: "Mark Moyo",
    role: "Electrician",
    image: "https://i.pravatar.cc/150?u=markmoyo",
    text: "Since using the stamp and signature feature, my invoices look far more professional. Clients take them seriously and I get paid without the back-and-forth.",
  },
  {
    name: "Gregquinn Lee",
    role: "Founder, Reelancestry Streaming",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gracious",
    text: "The automated recurring billing feature has been a game-changer for our subscription business. Our cash flow has never been better.",
  },
  {
    name: "Donald Potts",
    role: "Owner, Gerbo AI Call Answering AI",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Donald",
    text: "Best invoicing software we've used. Simple, powerful, and the support team is incredibly responsive.",
  },
];

const PLANS = [
  {
    name: "Starter",
    usdPrice: 0,
    period: "Forever Free",
    popular: false,
    desc: "Perfect for freelancers and solo entrepreneurs",
    features: [
      "Up to 5 clients",
      "Unlimited invoices",
      "Basic reports",
      "Email support",
      "Mobile app access",
    ],
    cta: "Get Started Free",
  },
  {
    name: "Professional",
    usdPrice: 15,
    period: "per month",
    popular: true,
    desc: "Ideal for growing businesses",
    features: [
      "Unlimited clients",
      "Recurring billing",
      "Time tracking",
      "Advanced reports",
      "Priority support",
      "Custom branding",
      "Payment integrations",
      "API access",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    usdPrice: 25,
    period: "per month",
    popular: false,
    desc: "For large teams and businesses",
    features: [
      "Everything in Professional",
      "Multi-user access",
      "Advanced permissions",
      "Dedicated account manager",
      "Custom integrations",
      "SLA guarantee",
      "White-label option",
      "Custom training",
    ],
    cta: "Contact Sales",
  },
];

const FAQS = [
  {
    q: "Is GerboAI really free?",
    a: "Yes! Our Starter plan is completely free forever. Unlimited invoices for up to 5 clients — no credit card required.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely. No long-term contracts or cancellation fees. Upgrade, downgrade, or cancel any time from your account settings.",
  },
  {
    q: "What payment methods do you accept?",
    a: "All major credit cards (Visa, Mastercard, Amex), PayPal, and bank transfers through our integrated payment processors.",
  },
  {
    q: "Is my data secure?",
    a: "Security is our top priority. 256-bit SSL encryption, regular audits, and full GDPR and SOC 2 compliance.",
  },
  {
    q: "Do you offer customer support?",
    a: "Yes! Email support for all users. Professional and Enterprise plans get priority support with live chat access.",
  },
  {
    q: "Can I import my existing data?",
    a: "Yes — import clients and invoices from Excel, CSV, or other invoicing platforms using our built-in import tool.",
  },
];

const METRICS = [
  { label: "Monthly Revenue", value: "$548K", delta: "↑ 18% vs last month" },
  { label: "Active Businesses", value: "10,240", delta: "↑ 9% vs last month" },
  { label: "Invoices Sent", value: "84,300", delta: "↑ 22% vs last month" },
  { label: "Avg. Payment Time", value: "3.1 days", delta: "↓ 40% faster" },
];

const FUNNEL = [
  { label: "Invoice sent", pct: 100 },
  { label: "Opened", pct: 82 },
  { label: "Clicked pay", pct: 61 },
  { label: "Paid on time", pct: 74 },
  { label: "Collected", pct: 97 },
];

const NAV = [
  { id: "features", label: "Features", type: "scroll" },
  { id: "ai-invoicing", label: "AI Invoicing", type: "scroll" },
  { id: "call-answering", label: "Call Answering", type: "scroll" },
  { id: "pricing", label: "Pricing", type: "scroll" },
  { id: "customers", label: "Customers", type: "modal" },
  { id: "faq", label: "FAQ", type: "modal" },
];

/* ─── Modal shell ────────────────────────────────────────────────────────── */
const Modal = ({ title, subtitle, onClose, wide, children }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="lp-modal-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`lp-modal${wide ? " wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <button className="lp-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <div className="lp-modal-head">
          <h2>{title}</h2>
          {subtitle}
        </div>
        {children}
      </div>
    </div>
  );
};
const AIDemo = () => {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(0);
  const demo = AI_DEMOS[idx];
  const done = typed >= demo.prompt.length;

  useEffect(() => {
    if (!done) {
      const t = setTimeout(() => setTyped((n) => n + 1), 38);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setIdx((i) => (i + 1) % AI_DEMOS.length);
      setTyped(0);
    }, 3800);
    return () => clearTimeout(t);
  }, [typed, done]);

  const subtotal = demo.lines.reduce((s, l) => s + l.q * l.r, 0);
  const vat = subtotal * 0.15;

  return (
    <div
      className="ai-demo"
      aria-label="Example of GerboAI AI creating an invoice"
    >
      <div className="ai-chat">
        <div className="ai-chat-label">
          <Sparkles size={14} /> GerboAI AI
        </div>
        <div className="ai-bubble">
          {demo.prompt.slice(0, typed)}
          {!done && <span className="ai-caret" />}
        </div>
        {done && (
          <div className="ai-reply">
            Done. I've filled in your document.
            <span className="ai-chip">{demo.note}</span>
          </div>
        )}
      </div>

      <div className={`ai-paper${done ? " on" : ""}`}>
        <div className="ai-paper-head">
          <strong>{idx === 1 ? "QUOTE" : "INVOICE"}</strong>
          <span>{demo.client}</span>
        </div>
        {demo.lines.map((l) => (
          <div key={l.d} className="ai-row">
            <span>
              {l.d}{" "}
              <small>
                {l.q} × {fmtR(l.r)}
              </small>
            </span>
            <span>{fmtR(l.q * l.r)}</span>
          </div>
        ))}
        <div className="ai-row muted">
          <span>Subtotal</span>
          <span>{fmtR(subtotal)}</span>
        </div>
        <div className="ai-row muted">
          <span>VAT (15%)</span>
          <span>{fmtR(vat)}</span>
        </div>
        <div className="ai-row total">
          <span>Total</span>
          <span>{fmtR(subtotal + vat)}</span>
        </div>
      </div>
    </div>
  );
};

const POPPINS = `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');`;

const dashCss = `
  .lp {
    --base:#ffffff; --base-deep:#f7f7fb; --panel:#ffffff;
    --ink:#111827; --ink-mid:#4b5563; --ink-dim:#6b7280;
    --line:#eef0f4; --line-strong:#d9dce4;
    --accent:#010554; --accent-soft:#f1eaff; --signal:#0b8a5e;
    --serif:'Poppins',sans-serif; --purple:#010554; --purple-dark:#2c2e78; --lilac:#f1eaff; --lilac-mid:#e4d7ff;
    font-family:'Poppins',sans-serif; background:#dde1ea; overflow-x:clip; padding-bottom:0;
  }
  .lp h1,.lp h2,.lp h3 { font-family:'Poppins',sans-serif; font-weight:600; letter-spacing:-.01em; line-height:1.25; }
  .lp-content { background:transparent; }
  .lp ::selection { background:rgba(124,77,255,.2); }

  /* frame: sidebar | main | rail */
  .gd-frame { display:grid; grid-template-columns:240px minmax(0,1fr) 320px; background:#fff; min-height:100vh; }
  .gd-side, .gd-rail { position:sticky; top:0; height:100vh; overflow-y:auto; }
  .gd-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid var(--line); }
  .gd-rail { padding:22px 20px; border-left:1px solid var(--line); }
  .gd-main { background:#f7f7fb; padding:22px 18px 8px; min-width:0; }
  .gd-top { display:none; }

  .gd-group { font-size:10px; color:var(--ink-dim); margin:22px 0 8px; letter-spacing:.06em; text-transform:uppercase; }
  .gd-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 8px; background:none; border:none; font:500 12.5px 'Poppins',sans-serif; color:var(--ink-mid); cursor:pointer; text-align:left; border-radius:10px; transition:background .15s,color .15s; }
  .gd-nav:hover { background:var(--lilac); color:var(--purple); }
  .gd-nav.active { background:var(--lilac-mid); color:var(--purple-dark); }
  .gd-ico { width:26px; height:26px; border-radius:8px; background:var(--lilac); display:grid; place-items:center; font-size:13px; flex-shrink:0; }
  .gd-promo { margin-top:auto; border-radius:16px; background:#fff; box-shadow:0 8px 24px rgba(30,41,59,.12); padding:16px 14px; text-align:center; }
  .gd-promo p { margin:8px 0 6px; font-size:11.5px; line-height:1.5; color:var(--ink-dim); }
  .gd-link { background:none; border:none; color:var(--purple); font:600 12px 'Poppins',sans-serif; cursor:pointer; }

  /* cards in the main column */
  .gd-card { border-radius:12px; padding:30px 32px; margin-bottom:14px; box-shadow:0 2px 8px rgba(30,41,59,.08); }
  .gd-hero { background:var(--purple); color:#fff; display:grid; grid-template-columns:1.05fr .95fr; gap:24px; align-items:center; overflow:hidden; }
  .gd-hero h1 { color:#fff; font-size:clamp(1.8rem,3.2vw,2.6rem); margin:0 0 14px; }
  .gd-hero h1 em { font-style:italic; color: #a75508; border-radius:10px; padding:0 10px; }
  .gd-hero p { font-size:13.5px; line-height:1.65; margin:0 0 22px; color:rgba(255,255,255,.9); max-width:380px; }
  .gd-hero-art { min-width:0; display:flex; justify-content:center; }
  .gd-btn-white { background:#fff; color:var(--ink); border:none; border-radius:8px; padding:12px 24px; font:600 13px 'Poppins',sans-serif; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,.12); transition:transform .15s; }
  .gd-btn-white:hover { transform:translateY(-1px); }
  .gd-badges { display:flex; gap:10px; align-items:center; margin-top:20px; flex-wrap:wrap; }
  .gd-badges img { height:84px; width:auto; display:block; }

  .gd-main .lp-section { padding:0; margin-bottom:14px; }
  .gd-main .lp-section-inner { max-width:none; background:#fff; border-radius:12px; padding:30px 28px; box-shadow:0 2px 8px rgba(30,41,59,.08); }
  .gd-main .lp-section-head { margin-bottom:24px; }
  .gd-main .lp-section-head h2 { font-size:clamp(1.3rem,2.3vw,1.8rem); margin-bottom:10px; }
  .gd-main .lp-section-head p { font-size:13.5px; line-height:1.65; }
  .gd-main .lp-cards, .gd-main .lp-plans, .gd-main .ai-points { display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:14px; }
  .gd-main .lp-card { opacity:1; transform:none; min-height:0; padding:20px; background:#f7f7fb; border:1px solid var(--line); border-radius:12px; }
  .gd-main .lp-card h3 { font-size:15.5px; margin:14px 0 6px; }
  .gd-main .lp-card p, .gd-main .ai-points .lp-card p { font-size:12.5px; line-height:1.6; }
  .gd-main .ai-points .lp-card h3 { font-size:15.5px; margin:14px 0 6px; }
  .gd-main .lp-card-icon { margin-bottom:0; background:var(--lilac-mid); color:var(--purple); }
  .ai-layout { display:grid; gap:18px; }
  .ai-demo { min-height:0; border-radius:12px; padding:20px; }
  .ai-bubble { border:1px solid var(--line); }
  .ai-points .lp-cta-btns { grid-column:1 / -1; }

  .gd-main .lp-industries { padding:0; margin-bottom:14px; }
  .gd-main .lp-industries-inner { max-width:none; background:var(--lilac); border:none; border-radius:12px; padding:30px 28px; }
  .gd-main .lp-industries-text h2 { font-size:clamp(1.3rem,2.3vw,1.8rem); }
  .gd-main .lp-industries-text p { font-size:13.5px; }
  .lp-pill { background:#fff; border-color:var(--lilac-mid); font-size:12.5px; }
  .lp-pill:hover { background:var(--purple); border-color:var(--purple); color:#fff; }

  .gd-main .lp-cta { padding:0; margin-bottom:14px; }
  .gd-main .lp-cta-card { max-width:none; background:var(--purple); border:none; border-radius:12px; padding:44px 28px; }
  .gd-main .lp-cta-card h2 { color:#fff; font-size:clamp(1.4rem,2.6vw,2rem); }
  .gd-main .lp-cta-card p { color:rgba(255,255,255,.88); font-size:14px; }
  .gd-main .lp-cta-card .lp-btn-dark { background:#fff; color:var(--purple-dark); }
  .gd-main .lp-cta-card .lp-btn-light { color:#fff; border-color:rgba(255,255,255,.5); }
  .gd-main .lp-cta-card .lp-btn-light:hover { background:rgba(255,255,255,.14); }

  /* buttons, plans, footer re-themed */
  .lp-btn { border-radius:8px; font-family:'Poppins',sans-serif; font-size:13.5px; font-weight:600; }
  .lp-btn-dark { background:var(--purple); color:#fff; }
  .lp-btn-dark:hover { background:var(--purple-dark); }
  .lp-btn-light { border-color:var(--line-strong); color:var(--ink); }
  .lp-btn-light:hover { background:var(--lilac); }
  .lp-plan.popular { border-color:var(--purple); box-shadow:0 0 0 1px var(--purple); }
  .lp-plan-badge { background:var(--purple); color:#fff; }
  .lp-funnel-bar { background:var(--purple); color:#fff; }
  .lp-modal-close { background:var(--lilac); }
  .lp-modal-close:hover { background:var(--lilac-mid); }
  .lp-footer { background:#fff; border-top:1px solid var(--line); }
  .lp-footer-social img { filter:brightness(0); opacity:.7; }
  .lp-footer-social:hover { background:var(--lilac); }

  /* right rail */
  .gd-label { font-size:9.5px; font-weight:600; color:var(--ink-dim); margin:20px 0 8px; letter-spacing:.06em; text-transform:uppercase; }
  .gd-avatars { display:flex; }
  .gd-avatars img { width:28px; height:28px; border-radius:50%; border:2px solid #fff; margin-left:-6px; object-fit:cover; background:var(--lilac); }
  .gd-avatars img:first-child { margin-left:0; }
  .gd-input { display:flex; align-items:center; border:1px solid var(--line); border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(30,41,59,.05); }
  .gd-input input { flex:1; min-width:0; border:none; outline:none; background:transparent; font:400 12px 'Poppins',sans-serif; padding:8px 0; color:var(--ink); }
  .gd-input button { background:none; border:none; color:var(--purple); cursor:pointer; font-size:15px; padding:6px 8px; }
  .gd-quote { font-size:13px; font-weight:600; line-height:1.45; margin:0; }
  .gd-quote small { display:block; font-size:10.5px; font-weight:400; color:var(--ink-dim); margin-top:6px; }
  .gd-dots { display:flex; gap:6px; margin-top:10px; }
  .gd-dots button { width:7px; height:7px; border-radius:50%; border:none; padding:0; background:#cfc8e6; cursor:pointer; }
  .gd-dots button.on { background:var(--purple); }
  .gd-stats { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .gd-stat { background:var(--lilac); border:none; border-radius:10px; padding:10px 12px; text-align:left; cursor:pointer; font-family:inherit; }
  .gd-stat b { display:block; font-size:15px; font-weight:600; color:var(--purple-dark); }
  .gd-stat span { font-size:10px; color:var(--ink-dim); }
  .gd-add { width:100%; border:none; border-radius:10px; background:var(--lilac-mid); color:var(--purple-dark); font:600 12px 'Poppins',sans-serif; padding:12px; cursor:pointer; margin-top:18px; }
  .gd-add:hover { background:#d9c8ff; }
  .gd-ghost { background:none; border:1px solid var(--line); border-radius:8px; padding:7px 14px; font:500 11.5px 'Poppins',sans-serif; color:var(--ink); cursor:pointer; }
  .gd-ghost:hover { border-color:var(--purple); color:var(--purple); }

  /* responsive */
  @media (max-width:1100px) {
    .gd-frame { grid-template-columns:200px minmax(0,1fr); }
    .gd-rail { grid-column:1 / -1; position:static; height:auto; border-left:none; border-top:1px solid var(--line); }
  }
  @media (max-width:768px) {
    .lp { padding-bottom:68px; }
    .gd-frame { grid-template-columns:1fr; }
    .gd-side { display:none; }
    .gd-top { display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:90; background:rgba(255,255,255,.95); backdrop-filter:blur(12px); padding:10px 18px; border-bottom:1px solid var(--line); }
    .gd-top img { height:32px; }
    .gd-main { padding:14px 12px 4px; }
    .gd-hero { grid-template-columns:1fr; padding:24px 20px; }
    .gd-main .lp-section-inner, .gd-main .lp-industries-inner { padding:22px 16px; }
    .lp-bottom-nav { background:rgba(255,255,255,.96); }
    .lp-bottom-tab.active { color:var(--purple); }
  }
`;

/* ─── Page ───────────────────────────────────────────────────────────────── */
const SIDE = [
  {
    title: "Explore",
    items: [
      { id: "features", icon: "⚡", label: "Features", type: "scroll" },
      { id: "ai-invoicing", icon: "✨", label: "AI Invoicing", type: "scroll" },
      {
        id: "call-answering",
        icon: "📞",
        label: "Call Answering",
        type: "scroll",
      },
      { id: "pricing", icon: "💳", label: "Pricing", type: "scroll" },
    ],
  },
  {
    title: "Discover",
    items: [
      { id: "marketplace", icon: "🏪", label: "Marketplace", type: "modal" },
      { id: "customers", icon: "💬", label: "Customers", type: "modal" },
      { id: "numbers", icon: "📈", label: "Platform numbers", type: "modal" },
      { id: "faq", icon: "❓", label: "FAQ", type: "modal" },
    ],
  },
];

const LandingPage = () => {
  const { isOpen, intent, open, close } = useIndustryPicker();
  const navigate = useNavigate();
  const {
    currencyCode,
    countryName,
    loading: currencyLoading,
    formatCurrency: formatVisitorCurrency,
  } = useAppCurrency();
  const showUSD = ["ZWG", "ZWL"].includes(currencyCode);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState(null); // 'customers' | 'faq' | 'marketplace' | 'numbers'
  const [activeTab, setActiveTab] = useState("home");
  const [quote, setQuote] = useState(0);
  const [quickName, setQuickName] = useState("");

  const closeModal = React.useCallback(() => setModal(null), []);
  const openModal = (id) => {
    setMobileOpen(false);
    setModal(id);
  };

  const localPrice = (usd) => {
    if (currencyLoading) return null;
    if (usd === 0) return "Free";
    if (showUSD) return `$${usd}`;
    return formatVisitorCurrency(usd, "USD", { fractionDigits: 0 });
  };

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleNav = (item) => {
    setMobileOpen(false);
    setActiveTab(item.id);
    item.type === "scroll" ? scrollTo(item.id) : openModal(item.id);
  };

  const openMarket = () =>
    window.open("https://market.gerboai.com", "_blank", "noopener,noreferrer");

  const openCalendly = () => {
    if (window.Calendly)
      window.Calendly.initPopupWidget({
        url: "https://calendly.com/gabriel-solidflo/30min?background_color=1a2340&text_color=ffffff&primary_color=e8442a",
      });
  };

  /* Calendly */
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  /* Vapi (unchanged) */
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
    script.async = true;
    script.onload = () => {
      const container = document.getElementById("vapi-widget-container");
      if (container && !container.querySelector("vapi-widget")) {
        const widget = document.createElement("vapi-widget");
        widget.setAttribute(
          "public-key",
          "6fbcc6b2-c19e-4f0a-b3fb-dac4a5a4f377",
        );
        widget.setAttribute(
          "assistant-id",
          "7e49f9c1-b56a-4892-8c1f-28de1bb0428c",
        );
        widget.setAttribute("mode", "chat");
        widget.setAttribute("theme", "dark");
        widget.setAttribute("base-bg-color", "#002c7e");
        widget.setAttribute("accent-color", "#000000");
        widget.setAttribute("position", "bottom-right");
        widget.setAttribute("title", "Gerbo Assistant");
        widget.setAttribute("label", "");
        widget.setAttribute(
          "chat-first-message",
          "Hey, How can I help you today?",
        );
        widget.setAttribute("consent-required", "false");
        container.appendChild(widget);
      }
    };
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  /* Rotate the testimonial in the right rail */
  useEffect(() => {
    const t = setInterval(
      () => setQuote((q) => (q + 1) % TESTIMONIALS.length),
      7000,
    );
    return () => clearInterval(t);
  }, []);

  const bottomTabs = [
    {
      id: "home",
      label: "Home",
      action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    },
    {
      id: "features",
      label: "Features",
      action: () => scrollTo("features"),
      d: "M13 10V3L4 14h7v7l9-11h-7z",
    },
    {
      id: "pricing",
      label: "Pricing",
      action: () => scrollTo("pricing"),
      d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      id: "faq",
      label: "FAQ",
      action: () => openModal("faq"),
      d: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      id: "start",
      label: "Start",
      action: () => open("register"),
      d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    },
  ];

  const q = TESTIMONIALS[quote];

  return (
    <>
      {isOpen && <IndustryPickerModal onClose={close} intent={intent} />}

      <Helmet>
        <title>GerboAI — Business Management Software for 26 Industries</title>
        <meta
          name="description"
          content="GerboAI is business management software built for every trade — invoicing, quotes, scheduling and client management for mechanics, electricians, construction, healthcare, education and more. Free plan available, no credit card required."
        />
        <link rel="canonical" href="https://gerboai.com/" />
        <meta property="og:site_name" content="GerboAI" />
        <meta
          property="og:title"
          content="GerboAI — Business Management Software for 26 Industries"
        />
        <meta
          property="og:description"
          content="Invoicing, quotes, scheduling and client management — one platform built for every trade. Start free, no credit card required."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://gerboai.com/" />
        <meta property="og:image" content="https://gerboai.com/og-image.jpg" />
        <meta property="og:locale" content="en_ZA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="GerboAI — Business Management Software for 26 Industries"
        />
        <meta
          name="twitter:description"
          content="Invoicing, quotes, scheduling and client management — one platform built for every trade."
        />
        <meta name="twitter:image" content="https://gerboai.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "GerboAI",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://gerboai.com/",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              ratingCount: "10000",
            },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          })}
        </script>
      </Helmet>

      <div className="lp">
        <style>{POPPINS + css + callAnsweringCss + dashCss}</style>

        <div className="lp-content">
          {/* ── Mobile top bar + drawer ── */}
          <div className="gd-top">
            <img src={logo} alt="GerboAI" />
            <button
              className="lp-hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
          {mobileOpen && (
            <div
              className="lp-drawer-overlay"
              onClick={() => setMobileOpen(false)}
            />
          )}
          <div className={`lp-drawer${mobileOpen ? " open" : ""}`}>
            <button
              className="lp-drawer-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
            <div className="lp-drawer-links">
              {NAV.map((n) => (
                <button key={n.id} onClick={() => handleNav(n)}>
                  {n.label}
                </button>
              ))}
            </div>
            <div className="lp-drawer-ctas">
              <button
                className="lp-btn lp-btn-light lp-btn-block"
                onClick={() => open("login")}
              >
                Login
              </button>
              <button
                className="lp-btn lp-btn-dark lp-btn-block"
                onClick={() => open("register")}
              >
                Start free
              </button>
            </div>
          </div>

          <div className="gd-frame">
            {/* ── Sidebar ── */}
            <aside className="gd-side">
              <img
                src={logo}
                alt="GerboAI"
                style={{ width: 130, maxWidth: "100%" }}
              />
              {SIDE.map((g) => (
                <div key={g.title}>
                  <p className="gd-group">{g.title}</p>
                  {g.items.map((it) => (
                    <button
                      key={it.id}
                      className={`gd-nav${activeTab === it.id ? " active" : ""}`}
                      onClick={() => handleNav(it)}
                    >
                      <span className="gd-ico">{it.icon}</span>
                      {it.label}
                    </button>
                  ))}
                </div>
              ))}
              <div className="gd-promo">
                <div style={{ fontSize: 30 }}>🧑🏽‍💼</div>
                <p>Questions? Book a quick 30-minute demo.</p>
                <button className="gd-link" onClick={openCalendly}>
                  Talk to sales ›
                </button>
              </div>
            </aside>

            {/* ── Main ── */}
            <main className="gd-main">
              <header className="gd-card gd-hero">
                <div>
                  <h1>
                    Business Operations, made <em>Simple</em>
                  </h1>
                  <p>
                    Invoices, quotes, bookings and reports for every trade — one
                    simple platform to run your business.
                  </p>
                  <button
                    className="gd-btn-white"
                    onClick={() => open("register")}
                  >
                    Start free
                  </button>
                  <div className="gd-badges">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.gerboai.invoice&pcampaignid=web_share"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Get GerboAI on Google Play"
                    >
                      <img src={google} alt="Get GerboAI on Google Play" />
                    </a>
                    <a
                      href="https://apps.apple.com/search?term=GerboAI"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download GerboAI on the App Store"
                    >
                      <img
                        src={appStore}
                        alt="Download GerboAI on the App Store"
                      />
                    </a>
                  </div>
                </div>
                <div
                  className="gd-hero-art"
                  aria-label="GerboAI assistant preview"
                >
                  <HeroInvoiceOverlay />
                </div>
              </header>

              <section id="features" className="lp-section">
                <div className="lp-section-inner">
                  <div className="lp-section-head center">
                    <h2>Everything you need to run your business</h2>
                    <p>
                      Powerful tools that streamline your billing and help you
                      get paid faster.
                    </p>
                  </div>
                  <div className="lp-cards">
                    {FEATURES.map((f) => (
                      <div key={f.title} className="lp-card visible">
                        <div className="lp-card-icon">{f.icon}</div>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="ai-invoicing" className="lp-section">
                <div className="lp-section-inner">
                  <div className="lp-section-head center">
                    <h2>Invoice in 10 seconds. Just say what you did.</h2>
                    <p>
                      No forms and no typing line by line. Describe the job in
                      one sentence and GerboAI AI builds the invoice, quote or
                      purchase order for you.
                    </p>
                  </div>
                  <div className="ai-layout">
                    <AIDemo />
                    <div className="ai-points">
                      {AI_STEPS.map((s) => (
                        <div key={s.title} className="lp-card visible">
                          <div className="lp-card-icon">{s.icon}</div>
                          <h3>{s.title}</h3>
                          <p>{s.desc}</p>
                        </div>
                      ))}
                      <div className="lp-cta-btns">
                        <button
                          className="lp-btn lp-btn-dark lp-btn-lg"
                          onClick={() => open("register")}
                        >
                          Try AI invoicing free <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <CallAnswering
                localPrice={localPrice}
                currencyLoading={currencyLoading}
                onStart={() => open("register")}
                onContact={openCalendly}
              />

              <section id="pricing" className="lp-section">
                <div className="lp-section-inner">
                  <div className="lp-section-head center">
                    <h2>Simple, transparent pricing</h2>
                    <p>
                      Choose the plan that's right for you. All plans include a
                      14-day free trial.
                    </p>
                    {!currencyLoading && (
                      <span className="lp-currency-badge">
                        Prices shown in{" "}
                        <strong>{showUSD ? "USD" : currencyCode}</strong>
                        {countryName ? ` · ${countryName}` : ""}
                      </span>
                    )}
                  </div>
                  <div className="lp-plans">
                    {PLANS.map((plan) => (
                      <div
                        key={plan.name}
                        className={`lp-plan${plan.popular ? " popular" : ""}`}
                      >
                        {plan.popular && (
                          <div className="lp-plan-badge">Most popular</div>
                        )}
                        <div className="lp-plan-name">{plan.name}</div>
                        <div className="lp-plan-price">
                          {currencyLoading ? (
                            <span className="lp-price-skeleton" />
                          ) : (
                            localPrice(plan.usdPrice)
                          )}
                        </div>
                        <div className="lp-plan-period">
                          {plan.usdPrice > 0 ? `/ ${plan.period}` : plan.period}
                          {!currencyLoading &&
                            plan.usdPrice > 0 &&
                            !showUSD &&
                            currencyCode !== "USD" &&
                            ` · ≈ $${plan.usdPrice} USD`}
                        </div>
                        <div className="lp-plan-desc">{plan.desc}</div>
                        <ul className="lp-plan-features">
                          {plan.features.map((f) => (
                            <li key={f} className="lp-plan-feature">
                              <CheckCircle size={14} /> {f}
                            </li>
                          ))}
                        </ul>
                        <button
                          className={`lp-btn lp-btn-block ${plan.popular ? "lp-btn-dark" : "lp-btn-light"}`}
                          onClick={() => navigate("/register")}
                        >
                          {plan.cta}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="lp-industries">
                <div className="lp-industries-inner">
                  <div className="lp-industries-text">
                    <h2>26 industries. One marketplace.</h2>
                    <p>
                      Find trusted service providers across Gauteng, or list
                      your own business and start getting clients.
                    </p>
                    <div style={{ marginTop: 20 }}>
                      <button
                        className="lp-btn lp-btn-dark"
                        onClick={() => openModal("marketplace")}
                      >
                        Explore the marketplace <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="lp-pill-row">
                    {MARKET.map((m) => (
                      <button
                        key={m.title}
                        className="lp-pill"
                        onClick={() => openModal("marketplace")}
                      >
                        {m.emoji} {m.title}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <section className="lp-cta">
                <div className="lp-cta-card">
                  <h2>Ready to transform your billing?</h2>
                  <p>
                    Start your 14-day free trial today. No credit card required.
                  </p>
                  <div className="lp-cta-btns">
                    <button
                      className="lp-btn lp-btn-dark lp-btn-lg"
                      onClick={() => navigate("/register")}
                    >
                      Start free <ArrowRight size={16} />
                    </button>
                    <button
                      className="lp-btn lp-btn-light lp-btn-lg"
                      onClick={() => scrollTo("pricing")}
                    >
                      See pricing
                    </button>
                  </div>
                </div>
              </section>
            </main>

            {/* ── Right rail ── */}
            <aside className="gd-rail">
              <div
                style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}
              >
                <button className="gd-ghost" onClick={() => open("login")}>
                  Login
                </button>
                <button
                  className="lp-btn lp-btn-dark lp-btn-sm"
                  onClick={() => open("register")}
                >
                  Start free
                </button>
              </div>

              <p className="gd-label">Our clients</p>
              <div className="gd-avatars">
                {TESTIMONIALS.map((t) => (
                  <img key={t.name} src={t.image} alt="" />
                ))}
              </div>

              <p className="gd-label">Add quick invoice</p>
              <form
                className="gd-input"
                onSubmit={(e) => {
                  e.preventDefault();
                  open("register");
                }}
              >
                <input
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder="Client name"
                  aria-label="Client name"
                />
                <button type="submit" aria-label="Create invoice">
                  ➤
                </button>
              </form>

              <p className="gd-label">What owners say</p>
              <p className="gd-quote">
                “{q.text}”
                <small>
                  {q.name}, {q.role}
                </small>
              </p>
              <div className="gd-dots">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    className={i === quote ? "on" : ""}
                    onClick={() => setQuote(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <p className="gd-label">In numbers</p>
              <div className="gd-stats">
                {METRICS.map((m) => (
                  <button
                    key={m.label}
                    className="gd-stat"
                    onClick={() => openModal("numbers")}
                  >
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>

              <button className="gd-add" onClick={() => open("register")}>
                + Add new invoice
              </button>
            </aside>
          </div>

          {/* ── Footer (now a normal block under the dashboard frame) ── */}
          <footer className="lp-footer">
            <div className="lp-footer-grid">
              <div>
                <img src={logo} alt="GerboAI" className="lp-footer-logo" />
                <p className="lp-footer-tagline">
                  Free online invoicing for small businesses. Create and send
                  invoices, track time and expenses, and accept online payments.
                </p>
                <div className="lp-footer-socials">
                  {[
                    {
                      icon: facebook,
                      alt: "Facebook",
                      href: "https://web.facebook.com/solidflo.saas",
                    },
                    {
                      icon: twitter,
                      alt: "Twitter",
                      href: "https://x.com/solidflo_saas",
                    },
                    {
                      icon: instagram,
                      alt: "Instagram",
                      href: "https://www.instagram.com/solidflo_saas?igsh=MTdwcHlxc2gyemFzdw==",
                    },
                  ].map((s) => (
                    <a
                      key={s.alt}
                      href={s.href}
                      className="lp-footer-social"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.alt}
                    >
                      <img src={s.icon} alt="" />
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <div className="lp-footer-col-title">Product</div>
                <ul className="lp-footer-links">
                  <li>
                    <button onClick={() => scrollTo("features")}>
                      Features
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollTo("pricing")}>Pricing</button>
                  </li>
                  <li>
                    <button onClick={() => openModal("marketplace")}>
                      Marketplace
                    </button>
                  </li>
                  <li>
                    <button onClick={() => openModal("numbers")}>
                      Platform numbers
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <div className="lp-footer-col-title">Company</div>
                <ul className="lp-footer-links">
                  {[
                    ["About", "/about"],
                    ["Careers", "/careers"],
                    ["Press Kit", "/press-kit"],
                    ["Contact", "/contact"],
                    ["Partners", "/partners"],
                  ].map(([l, p]) => (
                    <li key={l}>
                      <button onClick={() => navigate(p)}>{l}</button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="lp-footer-col-title">Resources</div>
                <ul className="lp-footer-links">
                  {[
                    ["Help Center", "/help-center"],
                    ["Blogs", "/blogs"],
                    ["Tutorials", "/tutorials"],
                    ["Community", "/community"],
                    ["Privacy Policy", "/privacy"],
                    ["Terms of Service", "/terms"],
                  ].map(([l, p]) => (
                    <li key={l}>
                      <button onClick={() => navigate(p)}>{l}</button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lp-footer-bottom">
              <span>
                © {new Date().getFullYear()} GerboAI. All rights reserved.
              </span>
              <span>Modern Invoicing &amp; Billing</span>
            </div>
          </footer>
        </div>

        <CookieConsent />
        <div id="vapi-widget-container" />

        {/* ── Modals (unchanged content) ── */}
        {modal === "customers" && (
          <Modal
            title="Loved by growing businesses"
            onClose={closeModal}
            subtitle={<p>See what our customers have to say about GerboAI.</p>}
          >
            <div className="lp-quotes">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="lp-quote" style={{ margin: 0 }}>
                  <blockquote
                    className="lp-quote-text"
                    style={{ margin: "0 0 20px" }}
                  >
                    “{t.text}”
                  </blockquote>
                  <figcaption className="lp-quote-author">
                    <img src={t.image} alt="" />
                    <div>
                      <div className="lp-quote-name">{t.name}</div>
                      <div className="lp-quote-role">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Modal>
        )}

        {modal === "faq" && (
          <Modal
            title="Frequently asked questions"
            onClose={closeModal}
            subtitle={<p>Everything you need to know about GerboAI.</p>}
          >
            <div className="lp-faq-list">
              {FAQS.map((f) => (
                <details key={f.q} className="lp-faq-item">
                  <summary>
                    {f.q} <ChevronRight size={18} />
                  </summary>
                  <div className="lp-faq-a">{f.a}</div>
                </details>
              ))}
            </div>
          </Modal>
        )}

        {modal === "marketplace" && (
          <Modal
            wide
            title="Verified providers, every industry"
            onClose={closeModal}
            subtitle={
              <p>
                Browse and book trusted service providers across Gauteng — or
                list your own business and start getting clients today.
              </p>
            }
          >
            <div className="lp-market-grid">
              {MARKET.map((m) => (
                <button
                  key={m.title}
                  className="lp-market-card"
                  onClick={openMarket}
                >
                  <span className="lp-market-emoji">{m.emoji}</span>
                  <div className="lp-market-title">{m.title}</div>
                  <div className="lp-market-desc">{m.desc}</div>
                  <span className="lp-market-count">
                    {m.count} provider{m.count !== 1 ? "s" : ""} listed
                  </span>
                </button>
              ))}
            </div>
            <div className="lp-modal-actions">
              <button className="lp-btn lp-btn-dark" onClick={openMarket}>
                Browse marketplace <ArrowRight size={15} />
              </button>
              <button
                className="lp-btn lp-btn-light"
                onClick={() => {
                  closeModal();
                  open("register");
                }}
              >
                List my business
              </button>
            </div>
          </Modal>
        )}

        {modal === "numbers" && (
          <Modal
            wide
            title="Numbers that speak for themselves"
            onClose={closeModal}
            subtitle={<p>Platform activity across GerboAI businesses.</p>}
          >
            <div className="lp-metrics">
              {METRICS.map((m) => (
                <div key={m.label} className="lp-metric">
                  <div className="lp-metric-label">{m.label}</div>
                  <div className="lp-metric-value">{m.value}</div>
                  <div className="lp-metric-delta">{m.delta}</div>
                </div>
              ))}
            </div>
            <div className="lp-funnel-title">Invoice conversion funnel</div>
            {FUNNEL.map((r) => (
              <div key={r.label} className="lp-funnel-row">
                <div className="lp-funnel-label">{r.label}</div>
                <div className="lp-funnel-bar-wrap">
                  <div className="lp-funnel-bar" style={{ width: `${r.pct}%` }}>
                    {r.pct}%
                  </div>
                </div>
              </div>
            ))}
          </Modal>
        )}
      </div>

      {/* ── Mobile bottom nav ── */}
      <nav className="lp-bottom-nav" aria-label="Quick navigation">
        {bottomTabs.map((tab) => (
          <button
            key={tab.id}
            className={`lp-bottom-tab${activeTab === tab.id ? " active" : ""}`}
            onClick={() => {
              setActiveTab(tab.id);
              tab.action();
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d={tab.d} />
            </svg>
            {tab.label}
          </button>
        ))}
      </nav>
    </>
  );
};

export default LandingPage;
