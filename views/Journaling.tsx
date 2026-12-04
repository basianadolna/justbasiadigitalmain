import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import { type Locale, localePath } from "@/lib/i18n";
import { pagesCopy } from "@/lib/i18n/pages";
import "@/app/(site)/colors/colors.css";

const LUMA_URL = "https://luma.com/user/justbjournaling";
const INSTAGRAM_URL = "https://instagram.com/justbjournaling";
const stepStyles = [
  { bg: "var(--blush)", shadow: "var(--pink)" },
  { bg: "var(--mint)", shadow: "var(--green)" },
  { bg: "var(--yellow)", shadow: "var(--accent)" },
];

export function journalingMetadata(locale: Locale = "en"): Metadata {
  const c = pagesCopy(locale).journaling;
  return subpageMetadata({ path: "/journaling/", locale, title: c.title, description: c.description });
}

export default function JournalingView({ locale = "en" }: { locale?: Locale }) {
  const copy = pagesCopy(locale);
  const c = copy.journaling;
  return (
    <main id="main">
      <section className="section app-hero" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 60, width: 220, height: 220, background: "var(--mint)" }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">{c.eyebrow}</span>
            <h1 id="page-title" className="h2" lang="en">
              just b journaling<span className="dot">.</span>
            </h1>
            <p className="section-lede">{c.lede}</p>
            <div className="chips">
              {c.chips.map((chip) => (
                <span className="chip" key={chip}>{chip}</span>
              ))}
            </div>
            <div className="app-ctas">
              <a className="btn btn-dark" href={LUMA_URL} rel="noopener" data-cta="journaling-luma-events">
                {c.ctaLuma}
              </a>
              <a className="btn btn-light" href={INSTAGRAM_URL} rel="noopener" data-cta="journaling-instagram">
                {c.ctaInstagram}
              </a>
            </div>
            <p className="app-note">{c.note}</p>
          </div>
        </div>
      </section>

      <section className="truths" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="h2" style={{ color: "var(--cream)" }}>
            {c.howTitle}
            <span className="dot">.</span>
          </h2>
          <div className="grid">
            {c.steps.map((t, i) => (
              <div className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`} style={{ background: stepStyles[i % 3].bg, boxShadow: `6px 6px 0 ${stepStyles[i % 3].shadow}` }} key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-lavender faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="faq-side">
            <span className="eyebrow" style={{ background: "#fff" }}>{c.faqEyebrow}</span>
            <h2 id="faq-title" className="h2">
              {c.faqTitle}
              <span className="dot">.</span>
            </h2>
            <p className="section-lede">{c.faqLede}</p>
            <Link className="btn btn-light" href={localePath(locale, "/resources/")} data-cta="journaling-all-resources" style={{ alignSelf: "flex-start" }}>
              {copy.menu.allResources}
            </Link>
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
    </main>
  );
}
