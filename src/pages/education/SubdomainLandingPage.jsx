import { useNavigate } from "react-router-dom";
import Helmet from "react-helmet";
import { useSubdomain } from "../../hooks/useSubdomain";
import logotop from "../../assets/img/educare-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#2563EB",
  accentDark: "#1D4ED8",
  accentLight: "#E8F0FE",
  accentMid: "#C7DAFB",
  page: "#dde4ef",
  main: "#f6f9fd",
  white: "#ffffff",
  ink: "#1B2A3D",
  text: "#4A5568",
  muted: "#8d9bb0",
  line: "#e8edf5",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  .gd-page { min-height:100vh; background:${P.page}; padding:0px; font-family:'Poppins',sans-serif; color:${P.ink}; box-sizing:border-box; }
  .gd-frame { max-width:none; width:100%; margin:0; background:${P.white}; border-radius:0; overflow:hidden; display:grid; grid-template-columns:240px minmax(0,1fr) 320px; height:100vh; min-height:0; box-shadow:none; }
  .gd-side { padding:28px 22px 22px; display:flex; flex-direction:column; border-right:1px solid ${P.line}; overflow-y:auto; }
  .gd-main { background:${P.main}; padding:22px 18px 0; overflow-y:auto; }
  .gd-right { padding:22px 20px; border-left:1px solid ${P.line}; overflow-y:auto; }

  .gd-group { font-size:10px; color:${P.muted}; margin:22px 0 8px; }
  .gd-nav { display:flex; align-items:center; gap:12px; width:100%; padding:9px 4px; background:none; border:none; font:500 11.5px 'Poppins',sans-serif; color:${P.text}; cursor:pointer; text-align:left; border-radius:8px; }
  .gd-nav:hover, .gd-nav.active { color:${P.accent}; }
  .gd-nav:focus-visible, .gd-btn:focus-visible, .gd-plus:focus-visible { outline:2px solid ${P.accent}; outline-offset:2px; }
  .gd-nav .ico { width:18px; text-align:center; font-size:14px; }

  .gd-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(27,42,61,.12); padding:14px; text-align:center; }

  .gd-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(27,42,61,.08); overflow:hidden; position:relative; }
  .gd-card h2 { font-size:clamp(1.3rem,2.4vw,1.75rem); line-height:1.25; font-weight:500; margin:0 0 14px; }
  .gd-card p { font-size:11px; line-height:1.6; margin:0 0 18px; max-width:300px; }

  .gd-btn { border:none; border-radius:6px; padding:10px 18px; font:600 11px 'Poppins',sans-serif; cursor:pointer; transition:transform .15s, background .15s; }
  .gd-btn:hover { transform:translateY(-1px); }
  .gd-btn.white { background:${P.white}; color:${P.ink}; }
  .gd-btn.accent { background:${P.accent}; color:${P.white}; }
  .gd-btn.accent:hover { background:${P.accentDark}; }
  .gd-btn.soft { background:${P.accentMid}; color:${P.accentDark}; width:100%; padding:11px; }

  .gd-label { font-size:9px; color:${P.muted}; margin:18px 0 8px; letter-spacing:.04em; }
  .gd-avatars { display:flex; align-items:center; }
  .gd-avatars img { width:26px; height:26px; border-radius:50%; border:2px solid #fff; object-fit:cover; margin-left:-6px; }
  .gd-avatars img:first-child { margin-left:0; }
  .gd-plus { width:26px; height:26px; border-radius:50%; border:1px dashed ${P.muted}; background:none; color:${P.muted}; margin-left:6px; cursor:pointer; font-size:13px; line-height:1; }

  .gd-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(27,42,61,.05); }
  .gd-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .gd-store { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(27,42,61,.1); background:#fff; }

  .gd-art { flex-shrink:0; position:relative; width:230px; height:130px; }

  @media (max-width: 1060px) {
    .gd-frame { grid-template-columns:200px minmax(0,1fr); height:auto; }
    .gd-right { grid-column:1 / -1; border-left:none; border-top:1px solid ${P.line}; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:0 28px; }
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

/* Art for the blue card: stacked books + teacher */
function ArtClass() {
  const book = (l, t, w, c) => (
    <span
      style={{
        position: "absolute",
        left: l,
        top: t,
        width: w,
        height: 20,
        borderRadius: 3,
        background: c,
        boxShadow: "0 6px 12px rgba(10,30,90,.35)",
      }}
    />
  );
  return (
    <div className="gd-art" aria-hidden="true">
      {book(4, 98, 58, "#f59e0b")}
      {book(18, 76, 52, "#ef4444")}
      {book(4, 54, 56, "#10b981")}
      {book(172, 100, 50, "#f59e0b")}
      {book(184, 78, 38, "#ffffff")}
      <span style={{ position: "absolute", left: 76, top: 16, fontSize: 64 }}>
        🧑🏾‍🏫
      </span>
      <span style={{ position: "absolute", left: 132, top: 34, fontSize: 60 }}>
        📚
      </span>
    </div>
  );
}

/* Art for the light card: phone with fee invoice */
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
          background: P.accent,
          padding: "12px 10px",
          color: "#fff",
          boxShadow: "0 12px 24px rgba(29,78,216,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.9 }}>INV-0042 · Term 1</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R4 002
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
                background: "rgba(255,255,255,.4)",
                borderRadius: 3,
              }}
            />
          ))}
        </div>
      </div>
      <span style={{ position: "absolute", left: 120, top: 40, fontSize: 64 }}>
        🧒🏽
      </span>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function SubdomainLandingPage() {
  const navigate = useNavigate();
  const { subdomain } = useSubdomain();
  const siteUrl = `https://${subdomain}.gerboai.com/`;

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "education");
    navigate("/register?industry=education");
  };

  const nav = [
    {
      title: "General",
      items: [
        {
          icon: "▦",
          label: "School overview",
          active: true,
          onClick: goRegister,
        },
        { icon: "👩‍🎓", label: "Student profiles", onClick: goRegister },
        { icon: "✅", label: "Attendance", onClick: goRegister },
      ],
    },
    {
      title: "Academic",
      items: [
        { icon: "📋", label: "Report cards", onClick: goRegister },
        { icon: "🗓️", label: "Timetable", onClick: goRegister },
        { icon: "📢", label: "Notices", onClick: goRegister },
      ],
    },
    {
      title: "Professional",
      items: [
        { icon: "👤", label: "Sign in", onClick: goLogin },
        { icon: "💳", label: "Fees & invoices", onClick: goRegister },
        { icon: "🛡️", label: "Documents", onClick: goRegister },
      ],
    },
  ];

  const recent = [
    { name: "Edu-Stars Academy", meta: "INV-0042 · R4 002.00" },
    { name: "Sunrise Learning Centre", meta: "INV-0041 · R2 850.00" },
  ];

  const title =
    "School Management & Invoicing Software for Education | GerboAI";
  const desc =
    "Manage attendance, report cards, school notices, and fee invoicing — all in one place. Built for African schools and education businesses. Free plan available, no credit card required.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:site_name" content="GerboAI" />
        <meta property="og:title" content={title} />
        <meta
          property="og:description"
          content="Attendance, report cards, notices, and invoicing built for African schools and education businesses."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={`${siteUrl}og-image.jpg`} />
        <meta property="og:locale" content="en_ZA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta
          name="twitter:description"
          content="Attendance, report cards, and invoicing — built for African schools."
        />
        <meta name="twitter:image" content={`${siteUrl}og-image.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "GerboAI for Education",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: siteUrl,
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
              alt="Educare"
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
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏾‍🏫</div>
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
          <section className="gd-main" aria-label="Welcome to Educare">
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
                  SCHOOL DASHBOARD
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
                  <span>✅</span>
                  <span>📋</span>
                  <span>📢</span>
                  <span>💳</span>
                </div>
              </div>
            </div>

            {/* Card 1: blue */}
            <div
              className="gd-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  Educare for schools
                </h2>
                <p>
                  Run attendance, report cards, notices and fee invoicing from
                  one dashboard. Built for African schools and education
                  businesses.
                </p>
                <button className="gd-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtClass />
            </div>

            {/* Card 2: light */}
            <div className="gd-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Invoice fees
                  <br />
                  in 60 seconds
                </h2>
                <p style={{ color: P.text }}>
                  Send term fee invoices by email, SMS or WhatsApp. Parents pay
                  by EFT or card, and you're notified the moment funds arrive.
                </p>
                <button className="gd-btn accent" onClick={goRegister}>
                  Create a fee invoice
                </button>
              </div>
              <ArtPhone />
            </div>

            {/* Card 3: free plan, peeking like the reference */}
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
                  Start free. Upgrade when your school grows.
                </h2>
                <p style={{ color: P.text, marginBottom: 14 }}>
                  No credit card, no hidden fees. Everything talks to each
                  other, from attendance to reports to notices.
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <button className="gd-btn accent" onClick={goRegister}>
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
              <p className="gd-label">OUR LEARNERS</p>
              <Avatars ids={[1, 2, 3, 4, 5, 6, 7]} />

              <p className="gd-label">ADD QUICK NOTICE</p>
              <div className="gd-input">
                <input
                  placeholder="Notice to parents"
                  aria-label="Notice to parents"
                />
                <button
                  onClick={goRegister}
                  aria-label="Create notice"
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

              <p className="gd-label">SCHOOL FEEDBACK</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 44 }}>🧑🏽‍🏫</span>
                <p
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    lineHeight: 1.35,
                    margin: 0,
                  }}
                >
                  "Parents get notices and invoices without installing an app."
                  <span
                    style={{
                      display: "block",
                      fontSize: 9,
                      fontWeight: 400,
                      color: P.muted,
                      marginTop: 4,
                    }}
                  >
                    School principal, Cape Town
                  </span>
                </p>
              </div>
            </div>

            <div>
              <p className="gd-label">TEACHERS</p>
              <Avatars ids={[12, 13, 14, 15, 16, 17]} onAdd={goRegister} />

              <button
                className="gd-btn soft"
                style={{ marginTop: 16 }}
                onClick={goRegister}
              >
                + Add new learner
              </button>

              <p className="gd-label">PARENTS</p>
              <Avatars ids={[20, 21, 22]} onAdd={goRegister} />

              <p
                style={{ fontSize: 13, fontWeight: 600, margin: "22px 0 10px" }}
              >
                Recent fee invoices
              </p>
              <div style={{ display: "grid", gap: 10 }}>
                {recent.map((r) => (
                  <div className="gd-store" key={r.name}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: P.accent,
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                      }}
                    >
                      🎓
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
                      className="gd-btn accent"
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
