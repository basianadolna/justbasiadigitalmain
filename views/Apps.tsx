import type { Metadata } from "next";
import { subpageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";
import { pagesCopy } from "@/lib/i18n/pages";
import AppLanding from "@/components/AppLanding";
import "@/app/(site)/colors/colors.css";

export function lookingAwayMetadata(locale: Locale = "en"): Metadata {
  const c = pagesCopy(locale).lookingAway;
  return subpageMetadata({ path: "/looking-away/", locale, title: c.title, description: c.description });
}
export function LookingAwayView({ locale = "en" }: { locale?: Locale }) {
  return <AppLanding locale={locale} app="lookingAway" name="just b looking away" accent="var(--sky)" />;
}

export function coloringMetadata(locale: Locale = "en"): Metadata {
  const c = pagesCopy(locale).coloring;
  return subpageMetadata({ path: "/coloring/", locale, title: c.title, description: c.description });
}
export function ColoringView({ locale = "en" }: { locale?: Locale }) {
  return <AppLanding locale={locale} app="coloring" name="just b coloring" accent="var(--yellow)" />;
}
