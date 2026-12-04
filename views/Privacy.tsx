import type { Metadata } from "next";
import { getPrivacy, getSite } from "@/lib/sanity/data";
import { subpageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

export async function privacyMetadata(locale: Locale = "en"): Promise<Metadata> {
  const privacy = await getPrivacy(locale);
  return subpageMetadata({ path: "/privacy/", locale, title: privacy.seo.title, description: privacy.seo.description });
}

export default async function PrivacyView({ locale = "en" }: { locale?: Locale }) {
  const [site, privacy] = await Promise.all([getSite(locale), getPrivacy(locale)]);
  return (
    <main id="main" className="page">
      <div className="wrap">
        <h1>
          {privacy.title}
          <span className="dot">.</span>
        </h1>
        <p className="updated">
          {privacy.updatedLabel} <time dateTime={privacy.updatedDate}>{privacy.updatedDisplay}</time>
        </p>
        {privacy.blocks.map((b, i) => (
          <section key={i}>
            {b.heading ? <h2>{b.heading}</h2> : null}
            <p>
              {b.body}
              {i === privacy.blocks.length - 1 ? (
                <>
                  {" "}
                  <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
                </>
              ) : null}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
