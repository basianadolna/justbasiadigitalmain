"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// Pushes one "cta_click" event to dataLayer for every click on a link or button,
// anywhere on the site. Elements with data-cta use that as the id; everything
// else gets an id built from where it sits and what it says. Google Tag Manager
// picks the events up from there. Nothing is sent if no tag listens.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("a, button") as HTMLAnchorElement | HTMLButtonElement | null;
      if (!el) return;
      const text = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
      const href = el instanceof HTMLAnchorElement ? el.getAttribute("href") || "" : "";
      const area = el.closest("header") ? "header" : el.closest("footer") ? "footer" : el.closest("section[id]")?.id || "page";
      const kind = href.startsWith("mailto:") ? "email" : /^https?:/.test(href) ? "outbound" : el instanceof HTMLButtonElement ? "button" : "internal";
      (window.dataLayer = window.dataLayer || []).push({
        event: "cta_click",
        cta_id: el.getAttribute("data-cta") || `${area}-${slug(text) || "unlabelled"}`,
        cta_text: text,
        cta_area: area,
        cta_kind: kind,
        // Never send an email address or query string: keep only the destination.
        cta_url: kind === "email" ? "mailto" : href.split("?")[0],
        cta_notify: el.getAttribute("data-notify") || undefined,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
