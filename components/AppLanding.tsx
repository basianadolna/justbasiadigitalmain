import Link from "next/link";

export type AppLandingProps = {
  eyebrow: string;
  name: string;
  lede: string;
  chips: string[];
  notifyHref: string;
  notifyLabel: string;
  notifyNote: string;
  ctaId: string;
  notifyTag: string; // which app this signup is for, sent with the click event
  accent: string;
  points: { title: string; body: string; bg: string; shadow: string }[];
};

// Shared layout for the app pages (just b looking away, just b coloring).
export default function AppLanding(p: AppLandingProps) {
  return (
    <main id="main">
      <section className="section app-hero" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 60, width: 220, height: 220, background: p.accent }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">{p.eyebrow}</span>
            <h1 id="page-title" className="h2">
              {p.name}
              <span className="dot">.</span>
            </h1>
            <p className="section-lede">{p.lede}</p>
            <div className="chips">
              {p.chips.map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
            </div>
            <div className="app-ctas">
              <a className="btn btn-dark" href={p.notifyHref} data-cta={p.ctaId} data-notify={p.notifyTag}>
                {p.notifyLabel}
              </a>
              <Link className="btn btn-light" href="/resources/" data-cta={`${p.ctaId}-all`}>
                All resources
              </Link>
            </div>
            <p className="app-note">{p.notifyNote}</p>
          </div>
        </div>
      </section>
      <section className="truths" aria-label="What it does">
        <div className="wrap">
          <div className="grid">
            {p.points.map((t, i) => (
              <div className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`} style={{ background: t.bg, boxShadow: `6px 6px 0 ${t.shadow}` }} key={t.title}>
                <h2 style={{ fontFamily: "var(--serif)", fontWeight: 800, fontSize: 28, lineHeight: 1.1, margin: 0 }}>{t.title}</h2>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
