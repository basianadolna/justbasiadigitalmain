import type { Metadata } from "next";
import { subpageMetadata } from "@/lib/seo";
import { mail } from "@/lib/resources";
import AppLanding from "@/components/AppLanding";
import "../colors/colors.css";

const title = "just b coloring | Just Basia Digital";
const description = "A coloring app made from Basia Barbara Nadolna's own paintings. Tap to fill by number or color freely. Coming soon.";

export function generateMetadata(): Metadata {
  return subpageMetadata({ path: "/coloring/", title, description });
}

export default function Coloring() {
  return (
    <AppLanding
      eyebrow="Phone app · Coming soon"
      name="just b coloring"
      lede="A coloring app made from my own paintings. Color them as I make them, by number or completely your own way."
      chips={["iPhone and Android", "Coming soon"]}
      notifyHref={mail("Beta signup: just b coloring", "Please add me to the just b coloring beta list.\n\nName:\nPhone (iPhone or Android):")}
      notifyLabel="Sign up for the beta"
      notifyNote="This opens an email to me, already labelled for the coloring app. Add your name, send it, and you are on the beta list."
      notifyTag="coloring"
      ctaId="notify-coloring"
      accent="var(--yellow)"
      points={[
        { title: "My paintings, your colors", body: "Every page starts as one of my paintings. Some come half finished, so you pick up where I left off.", bg: "var(--blush)", shadow: "var(--pink)" },
        { title: "Two ways to color", body: "Tap to fill by number when you want calm, or switch to free coloring and choose every color yourself.", bg: "var(--mint)", shadow: "var(--green)" },
        { title: "Built-in breaks", body: "Gentle reminders to look away from the screen and to take a slow breath.", bg: "var(--lavender)", shadow: "var(--violet)" },
      ]}
    />
  );
}
