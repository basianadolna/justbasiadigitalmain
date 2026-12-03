import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import { resources } from "@/lib/resources";
import "../colors/colors.css";

const title = "Resources | Just Basia Digital";
const description = "Free tools, a desktop app in beta, live journaling events and art puzzles from Basia Barbara Nadolna and Just B.";

export function generateMetadata(): Metadata {
  return subpageMetadata({ path: "/resources/", title, description });
}

export default function Resources() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 70, width: 200, height: 200, background: "var(--lime)" }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">Resources</span>
            <h1 id="page-title" className="h2">
              Things to use, join and play with<span className="dot">.</span>
            </h1>
            <p className="section-lede">Everything I make outside of client work lives here. Use it, break it, and tell me what would make it better.</p>
          </div>
          <div className="resource-grid">
            {resources.map((r) => {
              const btn = { className: "btn btn-dark", "data-cta": `resource-${r.id}` };
              return (
                <article className="card" id={r.id} style={{ background: r.bg }} key={r.id}>
                  <h2 className="resource-title">{r.name}</h2>
                  <p>{r.body}</p>
                  <div className="chips">
                    {r.tags.map((t) => (
                      <span className="chip" key={t}>{t}</span>
                    ))}
                  </div>
                  {r.external || r.href.startsWith("mailto:") ? (
                    <a href={r.href} {...(r.external ? { rel: "noopener" } : {})} {...btn}>
                      {r.cta}
                    </a>
                  ) : (
                    <Link href={r.href} {...btn}>
                      {r.cta}
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
