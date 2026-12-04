import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import { Squiggle } from "@/components/Squiggle";
import ColorFinder from "@/components/ColorFinder";
import "./colors.css";

const title = "Headshot Color Finder | Just Basia Digital";
const description =
  "Free tool: add a photo, tap three spots, and get the exact colors to wear in your headshot for the message you want to send. Your photo never leaves your device.";

export function generateMetadata(): Metadata {
  return subpageMetadata({ path: "/colors/", title, description });
}

const truths = [
  {
    title: "The photo is the creative",
    body: "In paid media, creative does most of the heavy lifting. Your headshot is the creative that runs next to every comment, DM and application you send.",
    bg: "var(--blush)",
    shadow: "var(--pink)",
  },
  {
    title: "Fit first, message second",
    body: "The tool reads your undertone, depth and contrast to find colors that flatter you. Then it picks from those for the message you chose.",
    bg: "var(--mint)",
    shadow: "var(--green)",
  },
  {
    title: "A starting point, not a verdict",
    body: "Lighting changes everything a camera sees. Treat this like a first test, then check the colors against your face in a mirror by a window.",
    bg: "var(--yellow)",
    shadow: "var(--accent)",
  },
];

const faqs = [
  {
    q: "Where does my photo go?",
    a: "Nowhere. The page reads the pixels you tap inside your own browser. The photo is never uploaded, stored or sent to me or anyone else. Close the tab and it is gone.",
  },
  {
    q: "How does it work?",
    a: "It samples the color of your skin, hair and eyes, measures how warm or cool, light or deep, and soft or high contrast you are, and matches that to one of twelve color families used in seasonal color analysis.",
  },
  {
    q: "How accurate is it?",
    a: "Good enough to narrow the rack, not a replacement for an in-person draping. Yellow indoor light, filters and heavy makeup will skew it. If the result feels off, try a daylight photo and compare.",
  },
  {
    q: "Does color really change how I come across?",
    a: "Color associations are tendencies, not laws, and they vary by culture and industry. Blue tends to read as steady and saturated color tends to get noticed. Fit matters more: a color that suits you makes you look rested and present.",
  },
];

export default function Colors() {
  return (
    <main id="main">
      <section className="hero colors-hero" aria-labelledby="hero-title">
        <div className="circle hide-sm" style={{ left: -90, top: 150, width: 200, height: 200, background: "var(--lavender)" }}></div>
        <div className="wrap">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-hero">Free tool · Headshot Color Finder</span>
            <h1 id="hero-title">
              Your headshot is your{" "}
              <span className="underline-squiggle">
                first ad
                <Squiggle width={360} height={18} startY={9} dip={-10} repeats={19} />
              </span>
              <span className="dot">.</span>
            </h1>
            <p className="lede">
              People read your photo before they read your headline. Add a photo, tap three spots, tell me what you want to communicate, and get the exact colors to wear so you look like yourself on your best day.
            </p>
            <div className="hero-meta">
              <span className="chip">About 60 seconds</span>
              <span className="chip">Photo stays on your device</span>
              <span className="chip">No account</span>
            </div>
            <div className="hero-ctas">
              <a className="btn btn-dark" href="#tool" data-track="hero_start" data-cta="colors-hero-start">
                Find my colors
              </a>
              <a className="btn btn-light" href="#how" data-cta="colors-hero-how">
                How it works
              </a>
            </div>
          </div>
          <div className="hero-art">
            <div className="circle" style={{ left: "6%", top: "10%", width: "86%", aspectRatio: "1", background: "var(--blush)" }}></div>
            <div className="circle" style={{ right: 0, bottom: "6%", width: "27%", aspectRatio: "1", background: "var(--lime)" }}></div>
            <picture>
              <source srcSet="/assets/basia-avatar.avif" type="image/avif" />
              <img className="portrait" src="/assets/basia-avatar.webp" width="640" height="640" alt="Illustrated portrait of Basia Barbara Nadolna winking, in black cat-eye glasses and a blue shirt" fetchPriority="high" />
            </picture>
            <div className="sticker stat-a">
              <b>3 taps</b>
              <span>skin, hair, eyes</span>
            </div>
            <div className="sticker stat-b">0 photos uploaded</div>
          </div>
        </div>
      </section>

      <section id="tool" className="section band-white" aria-labelledby="tool-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow" style={{ background: "var(--yellow)" }}>The tool</span>
            <h2 id="tool-title" className="h2">
              Find your headshot colors<span className="dot">.</span>
            </h2>
            <p className="section-lede">Use a photo in soft daylight, no filter, face clearly visible. A selfie by a window beats a studio shot with heavy editing.</p>
          </div>
          <ColorFinder />
        </div>
      </section>

      <section id="how" className="truths" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="h2" style={{ color: "var(--cream)" }}>
            Why a paid media person cares about your shirt<span className="dot">.</span>
          </h2>
          <div className="grid">
            {truths.map((t, i) => (
              <div className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`} style={{ background: t.bg, boxShadow: `6px 6px 0 ${t.shadow}` }} key={t.title}>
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
            <span className="eyebrow" style={{ background: "#fff" }}>FAQ</span>
            <h2 id="faq-title" className="h2">
              Fair questions<span className="dot">.</span>
            </h2>
            <p className="section-lede">Feel free to challenge me on any of this.</p>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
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
            Got the photo sorted<span style={{ color: "var(--yellow)" }}>?</span>
          </h2>
          <p>The same thinking applies to your ads: one clear message, creative that fits, and a test instead of a guess. That is what I do at Just Basia Digital.</p>
          <div className="ctas">
            <Link className="btn btn-cream" href="/approach/" data-track="cta_approach" data-cta="colors-approach">
              See how I work
            </Link>
            <a className="btn btn-yellow" href="https://www.linkedin.com/in/barbaranadolna" rel="me" data-track="cta_linkedin" data-cta="colors-linkedin">
              Follow on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
