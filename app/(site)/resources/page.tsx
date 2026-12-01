import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import "../colors/colors.css";

const title = "Free resources | Just Basia Digital";
const description = "Free tools from Basia Barbara Nadolna. Start with the Headshot Color Finder: the colors to wear in your profile photo, worked out in your browser.";

export function generateMetadata(): Metadata {
  return subpageMetadata({ path: "/resources/", title, description });
}

const resources = [
  {
    title: "Headshot Color Finder",
    body: "Add a photo, tap your skin, hair and eyes, and pick what the photo should say. You get the exact colors to wear, with hex codes. Your photo never leaves your device.",
    tags: ["Free", "About 60 seconds", "No account"],
    href: "/colors/",
    cta: "Find my colors",
    id: "headshot-color-finder",
    bg: "var(--blush)",
  },
];

export default function Resources() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 70, width: 200, height: 200, background: "var(--lime)" }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">Free resources</span>
            <h1 id="page-title" className="h2">
              Tools you can use today<span className="dot">.</span>
            </h1>
            <p className="section-lede">Small, free things I build while doing the work. Use them, break them, and tell me what would make them better.</p>
          </div>
          <div className="resource-grid">
            {resources.map((r) => (
              <article className="card" style={{ background: r.bg }} key={r.id}>
                <h2 style={{ fontFamily: "var(--serif)", fontWeight: 800, fontSize: "clamp(24px,2.4vw,32px)", lineHeight: 1.15 }}>{r.title}</h2>
                <p>{r.body}</p>
                <div className="chips">
                  {r.tags.map((t) => (
                    <span className="chip" key={t}>{t}</span>
                  ))}
                </div>
                <Link className="btn btn-dark" href={r.href} data-cta={`resource-${r.id}`}>
                  {r.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
