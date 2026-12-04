// One list drives both the Resources menu panel and the /resources/ page, in both languages.
import { type Locale, localePath } from "./i18n";
import { pagesCopy } from "./i18n/pages";

export type ResourceItem = {
  id: "headshot-color" | "looking-away" | "coloring" | "journaling" | "puzzling";
  name: string;
  blurb: string; // one line, shown in the menu
  body: string; // shown on the Resources page
  tags: string[];
  href: string;
  cta: string;
  external?: boolean;
  bg: string;
  icon: "palette" | "eye" | "brush" | "calendar" | "puzzle";
};

const email = "basia@justbasiadigital.com";
export const mail = (subject: string, body?: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const BOOKING_URL = "https://calendly.com/basia-nadolna/30-minute-call";

// The "just b ..." names are brand names and stay the same in every language.
const base: Pick<ResourceItem, "id" | "name" | "href" | "external" | "bg" | "icon">[] = [
  { id: "headshot-color", name: "just b finding your headshot color", href: "/colors/", bg: "var(--blush)", icon: "palette" },
  { id: "looking-away", name: "just b looking away", href: "/looking-away/", bg: "var(--sky)", icon: "eye" },
  { id: "coloring", name: "just b coloring", href: "/coloring/", bg: "var(--yellow)", icon: "brush" },
  { id: "journaling", name: "just b journaling", href: "/journaling/", bg: "var(--mint)", icon: "calendar" },
  { id: "puzzling", name: "just b puzzling", href: "https://justbpainting.com/puzzling", external: true, bg: "var(--lavender)", icon: "puzzle" },
];

export function getResources(locale: Locale): ResourceItem[] {
  const copy = pagesCopy(locale).items;
  return base.map((r) => ({ ...r, ...copy[r.id], href: r.external ? r.href : localePath(locale, r.href) }));
}

export function getResourceMenu(locale: Locale) {
  const m = pagesCopy(locale).menu;
  return {
    labels: m,
    connect: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/barbaranadolna", external: true },
      { label: "@justbpainting", href: "https://www.instagram.com/justbpainting", external: true },
      { label: m.fieldNotes, href: localePath(locale, "/#notes") },
    ],
    getStarted: [
      { label: m.bookCall, href: `${BOOKING_URL}?utm_source=justbasiadigital&utm_medium=website&utm_content=resources-menu`, external: true },
      { label: m.approach, href: localePath(locale, "/approach/") },
      { label: m.faq, href: localePath(locale, "/#faq") },
      { label: m.allResources, href: localePath(locale, "/resources/") },
    ],
  };
}
