// One list drives both the Resources menu panel and the /resources/ page.
export type ResourceItem = {
  id: string;
  name: string;
  blurb: string; // one line, shown in the menu
  body: string; // shown on the Resources page
  tags: string[];
  href: string;
  cta: string;
  external?: boolean;
  bg: string;
  icon: "palette" | "eye" | "brush" | "calendar" | "puzzle";
  menuHref?: string; // where the menu item goes, when different from the button
};

const email = "basia@justbasiadigital.com";
export const mail = (subject: string, body?: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const BOOKING_URL = "https://calendly.com/basia-nadolna/30-minute-call";

export const resources: ResourceItem[] = [
  {
    id: "headshot-color",
    name: "just b finding your headshot color",
    blurb: "Free tool, about 60 seconds",
    body: "Add a photo, tap your skin, hair and eyes, and pick what the photo should say. You get the exact colors to wear, with hex codes. Your photo never leaves your device.",
    tags: ["Free tool", "About 60 seconds", "No account"],
    href: "/colors/",
    cta: "Find my colors",
    bg: "var(--blush)",
    icon: "palette",
  },
  {
    id: "looking-away",
    name: "just b looking away",
    blurb: "Butterfly eye-break app for desktop, open beta",
    body: "A butterfly visits your screen every 20 minutes to remind you to look far away and rest your eyes. It runs quietly in the background while you work.",
    tags: ["Desktop app", "Open beta"],
    href: "/looking-away/",
    cta: "See the app",
    bg: "var(--sky)",
    icon: "eye",
  },
  {
    id: "coloring",
    name: "just b coloring",
    blurb: "Coloring app made from my paintings, coming soon",
    body: "Color my paintings as I make them. Tap to fill by number, or go free and pick your own colors.",
    tags: ["Phone app", "Coming soon"],
    href: "/coloring/",
    cta: "See the app",
    bg: "var(--yellow)",
    icon: "brush",
  },
  {
    id: "journaling",
    name: "just b journaling",
    blurb: "Live writing events in NYC, Warsaw and Charleston",
    body: "A free, recurring space to write, reflect and think out loud together. Live events in New York, Warsaw and Charleston.",
    tags: ["Live events", "Community"],
    href: "/journaling/",
    cta: "See the events",
    bg: "var(--mint)",
    icon: "calendar",
  },
  {
    id: "puzzling",
    name: "just b puzzling",
    blurb: "Limited-edition art puzzles",
    body: "Puzzles made from hand-drawn art. Edition 01 is Mystic Devotion, 500 pieces.",
    tags: ["Art puzzles", "Limited edition"],
    href: "https://justbpainting.com/puzzling",
    cta: "See the puzzle",
    external: true,
    bg: "var(--lavender)",
    icon: "puzzle",
  },
];

export const resourceMenu = {
  connect: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/barbaranadolna", external: true },
    { label: "@justbpainting", href: "https://www.instagram.com/justbpainting", external: true },
    { label: "Field Notes", href: "/#notes" },
  ],
  getStarted: [
    { label: "Book a call", href: `${BOOKING_URL}?utm_source=justbasiadigital&utm_medium=website&utm_content=resources-menu`, external: true },
    { label: "Approach", href: "/approach/" },
    { label: "FAQ", href: "/#faq" },
    { label: "All resources", href: "/resources/" },
  ],
};
