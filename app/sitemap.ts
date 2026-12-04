import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { getApproach } from "@/lib/sanity/data";

const paths = ["/", "/approach/", "/resources/", "/colors/", "/looking-away/", "/coloring/", "/journaling/", "/privacy/"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const approach = await getApproach();
  const lastModified = approach.hero.updatedDate;
  return (["", "/pl"] as const).flatMap((prefix) =>
    paths.map((p) => ({
      url: `${siteUrl}${prefix}${p}`,
      lastModified,
      alternates: { languages: { en: `${siteUrl}${p}`, pl: `${siteUrl}/pl${p}` } },
    })),
  );
}
