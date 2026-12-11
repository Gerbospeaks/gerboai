import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import logotop from "../../assets/img/cleaning-logo-top.png";
import google from "../../assets/google-play.png";

/* ─── Tokens ─────────────────────────────────────────────────────────────── */
const P = {
  accent: "#0891B2",
  accentDark: "#0E7490",
  accentLight: "#E3F5FA",
  accentMid: "#BFE6F1",
  page: "#dce7ec",
  main: "#f5fafc",
  white: "#ffffff",
  ink: "#0b1f29",
  text: "#44606e",
  muted: "#8fa6b2",
  line: "#e8f0f4",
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

  .gd-contact { margin-top:auto; border-radius:16px; background:${P.white}; box-shadow:0 8px 24px rgba(11,31,41,.12); padding:14px; text-align:center; }

  .gd-card { border-radius:12px; padding:26px 28px; display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(11,31,41,.08); overflow:hidden; position:relative; }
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

  .gd-input { display:flex; align-items:center; border:1px solid ${P.line}; border-radius:10px; padding:4px 6px 4px 12px; box-shadow:0 2px 6px rgba(11,31,41,.05); }
  .gd-input input { flex:1; border:none; outline:none; font:400 11px 'Poppins',sans-serif; min-width:0; background:transparent; }

  .gd-store { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; box-shadow:0 4px 14px rgba(11,31,41,.1); background:#fff; }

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

/* Art for the teal card: soap bubbles + cleaner */
function ArtBubbles() {
  return (
    <div className="gd-art" aria-hidden="true">
      {[
        { l: 6, t: 40, s: 40 },
        { l: 36, t: 8, s: 56 },
        { l: 14, t: 86, s: 24 },
        { l: 196, t: 22, s: 30 },
        { l: 184, t: 76, s: 38 },
      ].map((b, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: b.l,
            top: b.t,
            width: b.s,
            height: b.s,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 28%, rgba(255,255,255,.95), rgba(255,255,255,.25) 55%, rgba(255,255,255,.1))",
            border: "1px solid rgba(255,255,255,.6)",
            boxShadow: "0 6px 14px rgba(5,60,80,.25)",
          }}
        />
      ))}
      <span style={{ position: "absolute", left: 86, top: 18, fontSize: 64 }}>
        🧑🏾
      </span>
      <span style={{ position: "absolute", left: 134, top: 38, fontSize: 60 }}>
        🧹
      </span>
    </div>
  );
}

/* Art for the light card: phone with booking */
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
          boxShadow: "0 12px 24px rgba(14,116,144,.35)",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 8, opacity: 0.85 }}>Patel Home</div>
        <div style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 4px" }}>
          R850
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
          CONFIRMED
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
        🙋🏽‍♀️
      </span>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function SubdomainLandingPage() {
  const navigate = useNavigate();

  const goLogin = () => navigate("/login");
  const goRegister = () => {
    localStorage.setItem("pendingDashboardId", "cleaning");
    navigate("/register?industry=cleaning");
  };

  const nav = [
    {
      title: "General",
      items: [
        { icon: "▦", label: "Dashboard", active: true, onClick: goRegister },
        { icon: "📅", label: "Bookings", onClick: goRegister },
        { icon: "🧾", label: "Invoices", onClick: goRegister },
      ],
    },
    {
      title: "Operations",
      items: [
        { icon: "🔁", label: "Recurring clients", onClick: goRegister },
        { icon: "🧽", label: "Staff & schedules", onClick: goRegister },
        { icon: "🔔", label: "Reminders", onClick: goRegister },
      ],
    },
    {
      title: "Professional",
      items: [
        { icon: "👤", label: "Sign in", onClick: goLogin },
        { icon: "👥", label: "Clients", onClick: goRegister },
        { icon: "📈", label: "Reports", onClick: goRegister },
      ],
    },
  ];

  const recent = [
    { name: "Patel Home", meta: "Deep clean · R850" },
    { name: "Botha Office", meta: "Weekly clean · R1 200" },
  ];

  return (
    <>
      <Helmet>
        <title>
          Invoicing & Booking Software for Cleaning Businesses | GerboAI
        </title>
        <meta
          name="description"
          content="Manage bookings, send professional invoices, and track recurring clients — all in one place. Built for African cleaning businesses, from domestic to commercial. Free plan available, no credit card required."
        />
        <link rel="canonical" href="https://cleaning.gerboai.com/" />
        <meta property="og:site_name" content="GerboAI" />
        <meta
          property="og:title"
          content="Invoicing & Booking Software for Cleaning Businesses | GerboAI"
        />
        <meta
          property="og:description"
          content="Bookings, invoicing, and client management built for African cleaning businesses — domestic, office, and commercial."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cleaning.gerboai.com/" />
        <meta
          property="og:image"
          content="https://cleaning.gerboai.com/og-image.jpg"
        />
        <meta property="og:locale" content="en_ZA" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Invoicing & Booking Software for Cleaning Businesses | GerboAI"
        />
        <meta
          name="twitter:description"
          content="Bookings, invoicing, and recurring client management — built for African cleaning businesses."
        />
        <meta
          name="twitter:image"
          content="https://cleaning.gerboai.com/og-image.jpg"
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "GerboAI for Cleaning Businesses",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://cleaning.gerboai.com/",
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
              <div style={{ fontSize: 34, lineHeight: 1 }}>🧑🏾</div>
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
                  BUSINESS DASHBOARD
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
                  <span>📅</span>
                  <span>🧾</span>
                  <span>💳</span>
                  <span>📊</span>
                </div>
              </div>
            </div>

            {/* Card 1: teal */}
            <div
              className="gd-card"
              style={{ background: P.accent, color: P.white }}
            >
              <div>
                <h2>
                  Welcome to
                  <br />
                  GerboAI for cleaning
                </h2>
                <p>
                  Manage bookings, send professional invoices and keep track of
                  recurring clients. Built for African cleaning businesses, from
                  domestic to commercial.
                </p>
                <button className="gd-btn white" onClick={goRegister}>
                  Start free, no card needed
                </button>
              </div>
              <ArtBubbles />
            </div>

            {/* Card 2: light */}
            <div className="gd-card" style={{ background: P.accentLight }}>
              <div>
                <h2>
                  Book it, clean it,
                  <br />
                  get paid
                </h2>
                <p style={{ color: P.text }}>
                  Confirm a booking, send the invoice when the job is done, and
                  let automatic reminders chase late payments for you.
                </p>
                <button className="gd-btn accent" onClick={goRegister}>
                  Add a booking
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
                  Start free. Upgrade when you're ready.
                </h2>
                <p style={{ color: P.text, marginBottom: 14 }}>
                  No credit card, no hidden fees. Move to a paid plan when your
                  client list grows.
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
              <p className="gd-label">OUR CLIENTS</p>
              <Avatars ids={[1, 2, 3, 4, 5, 6, 7]} />

              <p className="gd-label">ADD QUICK BOOKING</p>
              <div className="gd-input">
                <input placeholder="Client name" aria-label="Client name" />
                <button
                  onClick={goRegister}
                  aria-label="Create booking"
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

              <p className="gd-label">CLIENT FEEDBACK</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 44 }}>🧑🏽</span>
                <p
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    lineHeight: 1.35,
                    margin: 0,
                  }}
                >
                  "Clients get their invoice the moment the job is done."
                  <span
                    style={{
                      display: "block",
                      fontSize: 9,
                      fontWeight: 400,
                      color: P.muted,
                      marginTop: 4,
                    }}
                  >
                    Cleaning business owner, Cape Town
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
                + Add new booking
              </button>

              <p className="gd-label">RECURRING CLIENTS</p>
              <Avatars ids={[20, 21, 22]} onAdd={goRegister} />

              <p
                style={{ fontSize: 13, fontWeight: 600, margin: "22px 0 10px" }}
              >
                Recent jobs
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
                      🧽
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
