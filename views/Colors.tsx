import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import { Squiggle } from "@/components/Squiggle";
import ColorFinder from "@/components/ColorFinder";
import { localePath, type Locale } from "@/lib/i18n";
import { pagesCopy } from "@/lib/i18n/pages";
import "@/app/(site)/colors/colors.css";

export function colorsMetadata(locale: Locale = "en"): Metadata {
  const c = pagesCopy(locale).colors;
  return subpageMetadata({ path: "/colors/", locale, title: c.title, description: c.description });
}

const truthStyle = [
  { bg: "var(--blush)", shadow: "var(--pink)" },
  { bg: "var(--mint)", shadow: "var(--green)" },
  { bg: "var(--yellow)", shadow: "var(--accent)" },
];

export default function ColorsView({ locale = "en" }: { locale?: Locale }) {
  const c = pagesCopy(locale).colors;
  return (
    <main id="main">
      <section className="hero colors-hero" aria-labelledby="hero-title">
        <div className="circle hide-sm" style={{ left: -90, top: 150, width: 200, height: 200, background: "var(--lavender)" }}></div>
        <div className="wrap">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-hero">{c.eyebrow}</span>
            <h1 id="hero-title">
              {c.h1Pre}{" "}
              <span className="underline-squiggle">
                {c.h1Underline}
                <Squiggle width={360} height={18} startY={9} dip={-10} repeats={19} />
              </span>
              <span className="dot">.</span>
            </h1>
            <p className="lede">
              {c.lede}
            </p>
            <div className="hero-meta">
              {c.chips.map((x) => (
                <span className="chip" key={x}>{x}</span>
              ))}
            </div>
            <div className="hero-ctas">
              <a className="btn btn-dark" href="#tool" data-track="hero_start" data-cta="colors-hero-start">
                {c.ctaStart}
              </a>
              <a className="btn btn-light" href="#how" data-cta="colors-hero-how">
                {c.ctaHow}
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="circle" style={{ left: "6%", top: "10%", width: "86%", aspectRatio: "1", background: "var(--blush)" }}></div>
            <div className="circle" style={{ right: 0, bottom: "6%", width: "27%", aspectRatio: "1", background: "var(--lime)" }}></div>
            <picture>
              <source srcSet="/assets/basia-avatar.avif" type="image/avif" />
              <img className="portrait" src="/assets/basia-avatar.webp" width="640" height="640" alt={c.portraitAlt} fetchPriority="high" />
            </picture>
            <div className="sticker stat-a">
              <b>{c.stickerValue}</b>
              <span>{c.stickerLabel}</span>
            </div>
            <div className="sticker stat-b">{c.stickerB}</div>
          </div>
        </div>
      </section>

      <section id="tool" className="section band-white" aria-labelledby="tool-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow" style={{ background: "var(--yellow)" }}>{c.toolEyebrow}</span>
            <h2 id="tool-title" className="h2">
              {c.toolTitle}<span className="dot">.</span>
            </h2>
            <p className="section-lede">{c.toolLede}</p>
          </div>
          <ColorFinder locale={locale} />
        </div>
      </section>

      <section id="how" className="truths" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="h2" style={{ color: "var(--cream)" }}>
            {c.howTitle}<span className="dot">.</span>
          </h2>
          <div className="grid">
            {c.truths.map((t, i) => (
              <div className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`} style={{ background: truthStyle[i].bg, boxShadow: `6px 6px 0 ${truthStyle[i].shadow}` }} key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section band-lavender faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="faq-side">
            <span className="eyebrow" style={{ background: "#fff" }}>{c.faqEyebrow}</span>
            <h2 id="faq-title" className="h2">
              {c.faqTitle}<span className="dot">.</span>
            </h2>
            <p className="section-lede">{c.faqLede}</p>
          </div>
          <div className="faq-list">
            {c.faqs.map((f) => (
              <div className="qa" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" aria-labelledby="contact-title">
        <div className="circle" style={{ right: -60, top: -60, width: 200, height: 200, background: "var(--mint)" }}></div>
        <div className="wrap">
          <h2 id="contact-title">
            {c.contactTitle}<span style={{ color: "var(--yellow)" }}>?</span>
          </h2>
          <p>{c.contactBody}</p>
          <div className="ctas">
            <Link className="btn btn-cream" href={localePath(locale, "/approach/")} data-track="cta_approach" data-cta="colors-approach">
              {c.contactCta}
            </Link>
            <a className="btn btn-yellow" href="https://www.linkedin.com/in/barbaranadolna" rel="me" data-track="cta_linkedin" data-cta="colors-linkedin">
              {c.contactLinkedin}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
