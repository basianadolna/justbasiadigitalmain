import "@/app/globals.css";
import type { Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gtm from "@/components/Gtm";
import ClickTracker from "@/components/ClickTracker";
import PreviewBanner from "@/components/PreviewBanner";
import DeferredFonts from "@/components/DeferredFonts";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { getSite } from "@/lib/sanity/data";
// The page frame shared by both languages: head, header, footer and tracking.
export default async function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const isPreview = (await draftMode()).isEnabled;
  const site = await getSite(locale);
  return (
    <html lang={locale}>
      {/* Preload the two variable font files so they arrive before first
          paint: no swap reflow (CLS) and no CSS->font chain hop (LCP) */}
      <link rel="preload" href="/assets/fonts/dm-sans-400-800-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/assets/fonts/playfair-800-900-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <body>
        {/* No tracking in draft preview: preview pageviews must not reach analytics */}
        {!isPreview && site.gtmEnabled ? <Gtm containerId={site.gtmContainerId} /> : null}
        <a className="skip" href="#main">
          {site.skipLinkText}
        </a>
        <Header site={site} locale={locale} />
        {children}
        <Footer site={site} locale={locale} />
        <ClickTracker />
        <DeferredFonts />
        {isPreview ? (
          <>
            <VisualEditing />
            <PreviewBanner />
          </>
        ) : null}
      </body>
    </html>
  );
}
