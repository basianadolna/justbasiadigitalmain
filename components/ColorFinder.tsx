"use client";

import { useState } from "react";
import Script from "next/script";
import { colorToolMarkup } from "@/lib/colorToolMarkup";
import { colorToolMarkupPl } from "@/lib/colorToolMarkup.pl";
import type { Locale } from "@/lib/i18n";

declare global {
  interface Window {
    __jbdColors?: { init: (locale?: string) => void };
    __jbdColorsPl?: Record<string, string>;
  }
}

// The tool panel is static markup driven by /assets/colors-tool.js.
// Everything runs in the visitor's browser: the photo is never uploaded.
export default function ColorFinder({ locale = "en" }: { locale?: Locale }) {
  // The Polish dictionary has to be in place before the tool starts.
  const [dictReady, setDictReady] = useState(locale !== "pl");
  return (
    <>
      <div className="cf" dangerouslySetInnerHTML={{ __html: locale === "pl" ? colorToolMarkupPl : colorToolMarkup }} />
      {locale === "pl" && <Script src="/assets/colors-tool.pl.js" strategy="afterInteractive" onReady={() => setDictReady(true)} />}
      {dictReady && <Script src="/assets/colors-tool.js" strategy="afterInteractive" onReady={() => window.__jbdColors?.init(locale)} />}
    </>
  );
}
