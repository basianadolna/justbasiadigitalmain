import type { Metadata } from "next";
import Link from "next/link";
import { subpageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";
import { pagesCopy } from "@/lib/i18n/pages";
import { getResources } from "@/lib/resources";
import "@/app/(site)/colors/colors.css";

export function resourcesMetadata(locale: Locale = "en"): Metadata {
  const c = pagesCopy(locale).resources;
  return subpageMetadata({ path: "/resources/", locale, title: c.title, description: c.description });
}

export default function ResourcesView({ locale = "en" }: { locale?: Locale }) {
  const c = pagesCopy(locale).resources;
  return (
    <main id="main">
      <section className="section" aria-labelledby="page-title">
        <div className="circle hide-sm" style={{ right: -70, top: 70, width: 200, height: 200, background: "var(--lime)" }}></div>
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow eyebrow-hero">{c.eyebrow}</span>
            <h1 id="page-title" className="h2">
              {c.h1}
              <span className="dot">.</span>
            </h1>
            <p className="section-lede">{c.lede}</p>
          </div>
          <div className="resource-grid">
            {getResources(locale).map((r) => {
              const btn = { className: "btn btn-dark", "data-cta": `resource-${r.id}` };
              return (
                <article className="card" id={r.id} style={{ background: r.bg }} key={r.id}>
                  <h2 className="resource-title" lang="en">{r.name}</h2>
                  <p>{r.body}</p>
                  <div className="chips">
                    {r.tags.map((t) => (
                      <span className="chip" key={t}>{t}</span>
                    ))}
                  </div>
                  {r.external ? (
                    <a href={r.href} rel="noopener" {...btn}>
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
