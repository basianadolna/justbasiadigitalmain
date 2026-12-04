import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import "../colors/colors.css";

const title = "just b journaling | Just Basia Digital";
const description = "Just B Journaling is a free, recurring space to write, reflect and think out loud together, with live events in New York, Warsaw and Charleston.";
const LUMA_URL = "https://luma.com/user/justbjournaling";
const INSTAGRAM_URL = "https://instagram.com/justbjournaling";

export function generateMetadata(): Metadata {
  return subpageMetadata({ path: "/journaling/", title, description });
}

const steps = [
  { title: "Arrive and breathe", body: "A welcome and a moment to settle in before anything else.", bg: "var(--blush)", shadow: "var(--pink)" },
  { title: "Write", body: "In silence, at your own pace. No rules and no right way to do it.", bg: "var(--mint)", shadow: "var(--green)" },
  { title: "Silence or conversation", body: "Stay quiet or share. Your choice, every time.", bg: "var(--yellow)", shadow: "var(--accent)" },
];

const faqs = [
  { q: "What do I bring?", a: "A journal and a pen. I usually have a few extras, but yours is better." },
  { q: "Where does it happen?", a: "Live events have been held in New York, Warsaw and Charleston. Each event page on Luma has the date, time and address." },
  { q: "How do I hear about the next one?", a: "Every event is posted on Luma first. Follow @justbjournaling on Instagram for updates in between." },
];

export default function Journaling() {
  return (
    <main id="main">
      <section className="section app-hero" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 60, width: 220, height: 220, background: "var(--mint)" }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">Live events · Community</span>
            <h1 id="page-title" className="h2">
              just b journaling<span className="dot">.</span>
            </h1>
            <p className="section-lede">A free, recurring space for people who want to write, reflect and think out loud together. I don&apos;t run workshops and I don&apos;t teach. I open the door and hold it open for anyone who wants to sit down and write.</p>
            <div className="chips">
              <span className="chip">New York</span>
              <span className="chip">Warsaw</span>
              <span className="chip">Charleston</span>
            </div>
            <div className="app-ctas">
              <a className="btn btn-dark" href={LUMA_URL} rel="noopener" data-cta="journaling-luma-events">
                See events on Luma
              </a>
              <a className="btn btn-light" href={INSTAGRAM_URL} rel="noopener" data-cta="journaling-instagram">
                Follow @justbjournaling
              </a>
            </div>
            <p className="app-note">Registration happens on Luma, which sends the calendar invite and reminders.</p>
          </div>
        </div>
      </section>

      <section className="truths" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="h2" style={{ color: "var(--cream)" }}>
            What an evening looks like<span className="dot">.</span>
          </h2>
          <div className="grid">
            {steps.map((t, i) => (
              <div className={`truth ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`} style={{ background: t.bg, boxShadow: `6px 6px 0 ${t.shadow}` }} key={t.title}>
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
            <span className="eyebrow" style={{ background: "#fff" }}>Good to know</span>
            <h2 id="faq-title" className="h2">
              Before you come<span className="dot">.</span>
            </h2>
            <p className="section-lede">This is your time.</p>
            <Link className="btn btn-light" href="/resources/" data-cta="journaling-all-resources" style={{ alignSelf: "flex-start" }}>
              All resources
            </Link>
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
    </main>
  );
}
