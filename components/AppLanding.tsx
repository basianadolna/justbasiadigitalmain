import Link from "next/link";
import { type Locale, localePath } from "@/lib/i18n";
import { pagesCopy } from "@/lib/i18n/pages";
import { mail } from "@/lib/resources";

const pointStyles = [
  { bg: "var(--blush)", shadow: "var(--pink)" },
  { bg: "var(--mint)", shadow: "var(--green)" },
  { bg: "var(--yellow)", shadow: "var(--accent)" },
];

// Shared layout for the app pages (just b looking away, just b coloring).
export default function AppLanding({ locale, app, name, accent }: { locale: Locale; app: "lookingAway" | "coloring"; name: string; accent: string }) {
  const copy = pagesCopy(locale);
  const p = copy[app];
  const tag = app === "lookingAway" ? "looking-away" : "coloring";
  return (
    <main id="main">
      <section className="section app-hero" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 60, width: 220, height: 220, background: accent }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">{p.eyebrow}</span>
            <h1 id="page-title" className="h2" lang="en">
              {name}
              <span className="dot">.</span>
            </h1>
            <p className="section-lede">{p.lede}</p>
            <div className="chips">
              {p.chips.map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
            </div>
            <div className="app-ctas">
              {/* data-notify says which app the signup is for; the email subject carries the same label */}
              <a className="btn btn-dark" href={mail(p.notifySubject, p.notifyBody)} data-cta={`notify-${tag}`} data-notify={tag}>
                {p.notifyLabel}
              </a>
              <Link className="btn btn-light" href={localePath(locale, "/resources/")} data-cta={`notify-${tag}-all`}>
                {copy.menu.allResources}
              </Link>
            </div>
            <p className="app-note">{p.notifyNote}</p>
          </div>
        </div>
      </section>
      <section className="truths" aria-label={p.pointsLabel}>
        <div className="wrap">
          <div className="grid">
            {p.points.map((t, i) => (
              <div className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`} style={{ background: pointStyles[i % 3].bg, boxShadow: `6px 6px 0 ${pointStyles[i % 3].shadow}` }} key={t.title}>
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
