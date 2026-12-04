"use client";

import Script from "next/script";
import { colorToolMarkup } from "@/lib/colorToolMarkup";

declare global {
  interface Window {
    __jbdColors?: { init: () => void };
  }
}

// The tool panel is static markup driven by /assets/colors-tool.js.
// Everything runs in the visitor's browser: the photo is never uploaded.
export default function ColorFinder() {
  return (
    <>
      <div className="cf" dangerouslySetInnerHTML={{ __html: colorToolMarkup }} />
      <Script src="/assets/colors-tool.js" strategy="afterInteractive" onReady={() => window.__jbdColors?.init()} />
    </>
  );
}
