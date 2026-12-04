export type Locale = "en" | "pl";
export const locales: Locale[] = ["en", "pl"];

/** Prefix an internal path for the given language. External links, anchors and mailto are left alone. */
export function localePath(locale: Locale, href: string): string {
  if (locale === "en" || !href.startsWith("/") || href.startsWith("/pl/") || href === "/pl" || href.startsWith("/assets/")) return href;
  return `/pl${href}`;
}

/** The same page in the other language. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const bare = pathname.replace(/^\/pl(?=\/|$)/, "") || "/";
  return to === "pl" ? `/pl${bare === "/" ? "/" : bare}` : bare;
}
