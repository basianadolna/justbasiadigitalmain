import type { Metadata } from "next";
import { getApproach, getSite } from "@/lib/sanity/data";
import { subpageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";
import { Squiggle } from "@/components/Squiggle";

const stepColors = [
  { num: "var(--pink)", shadow: "var(--pink)", asks: "var(--blush)" },
  { num: "var(--mint)", shadow: "var(--green)", asks: "var(--mint)" },
  { num: "var(--yellow)", shadow: "var(--accent)", asks: "var(--yellow)" },
  { num: "var(--lavender)", shadow: "var(--violet)", asks: "var(--lavender)" },
];
const truthStyles = [
  { bg: "var(--blush)", shadow: "var(--pink)" },
  { bg: "var(--mint)", shadow: "var(--green)" },
  { bg: "var(--yellow)", shadow: "var(--accent)" },
];

export async function approachMetadata(locale: Locale = "en"): Promise<Metadata> {
  const approach = await getApproach(locale);
  const site = await getSite(locale);
  return subpageMetadata({
    path: "/approach/", locale,
    title: approach.seo.title,
    description: approach.seo.description,
    ogTitle: approach.seo.ogTitle,
    ogDescription: approach.seo.ogDescription,
    ogImageAlt: site.seo.ogImageAlt,
  });
}

export default async function ApproachView({ locale = "en" }: { locale?: Locale }) {
  const [site, approach] = await Promise.all([getSite(locale), getApproach(locale)]);
  return (
    <main id="main">
      <section className="approach-hero" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: 80, top: 30, width: 360, height: 360, background: "var(--blush)" }}></div>
        <div className="circle hide-sm" style={{ right: 360, top: 280, width: 110, height: 110, background: "var(--lime)" }}></div>
        <svg className="deco hide-sm" aria-hidden="true" width="200" height="80" viewBox="0 0 200 80" style={{ right: 150, top: 150 }} fill="none" stroke="#6C3FD8" strokeWidth="9" strokeLinecap="round">
          <path d="M10 56 C 30 18, 60 16, 68 42 C 76 68, 40 68, 48 44 C 56 20, 120 14, 190 50" />
        </svg>
        <div className="wrap">
          <div className="inner">
            <span className="eyebrow eyebrow-hero">{approach.hero.eyebrow}</span>
            <h1 id="page-title">
              {approach.hero.titleLine1}
              <br />
              {approach.hero.titleLine2Pre}{" "}
              <span className="underline-squiggle">
                {approach.hero.titleUnderline}
                <Squiggle width={280} height={20} startY={10} dip={-11} repeats={15} />
              </span>
              <span className="dot">.</span>
            </h1>
            <p className="lede">{approach.hero.lede}</p>
            <p className="updated">
              {approach.hero.byline} · {approach.hero.updatedLabel}{" "}
              <time dateTime={approach.hero.updatedDate}>{approach.hero.updatedDisplay}</time>
            </p>
          </div>
        </div>
      </section>

      <section className="steps" aria-label={approach.stepsLabel}>
        <div className="wrap">
          {approach.steps.map((s, i) => (
            <article className="step" key={s.num}>
              <div className="step-num" style={{ background: stepColors[i % 4].num }} aria-hidden="true">
                {s.num}
              </div>
              <div className="step-card" style={{ boxShadow: `7px 7px 0 ${stepColors[i % 4].shadow}` }}>
                <h2>{s.title}</h2>
                <p>{s.body || ("text" in s ? String((s as { text?: string }).text ?? "") : "")}</p>
                <div className="asks" style={{ background: stepColors[i % 4].asks }}>
                  <h3>{s.asksTitle}</h3>
                  <p>{s.asksBody}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="truths" aria-labelledby="truths-title">
        <svg className="deco hide-sm" aria-hidden="true" width="150" height="50" viewBox="0 0 150 50" style={{ right: 90, top: 60 }} fill="none" stroke="#BFE3CB" strokeWidth="8" strokeLinecap="round">
          <path d="M8 30 C 28 5, 48 50, 72 26 S 115 5, 140 26" />
        </svg>
        <div className="wrap">
          <h2 id="truths-title" className="h2" style={{ color: "var(--cream)" }}>
            {approach.truths.title}
            <span className="dot">.</span>
          </h2>
          <div className="grid">
            {approach.truths.items.map((t, i) => (
              <div
                className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`}
                style={{ background: truthStyles[i % 3].bg, boxShadow: `6px 6px 0 ${truthStyles[i % 3].shadow}` }}
                key={t.title}
              >
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <div className="circle" style={{ right: -50, bottom: -50, width: 200, height: 200, background: "var(--blush)" }}></div>
        <div className="wrap">
          <h2 id="contact-title">
            {approach.contact.title}
            <span style={{ color: "var(--yellow)" }}>?</span>
          </h2>
          <p>{approach.contact.body}</p>
          <div className="ctas">
            <a className="btn btn-cream" href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(approach.contact.emailSubject)}`}>
              {site.contactEmail}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
