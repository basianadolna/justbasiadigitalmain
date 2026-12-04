import type { Metadata } from "next";
import { subpageMetadata } from "@/lib/seo";
import { mail } from "@/lib/resources";
import AppLanding from "@/components/AppLanding";
import "../colors/colors.css";

const title = "just b looking away | Just Basia Digital";
const description = "A desktop app in open beta: a butterfly visits your screen every 20 minutes to remind you to look far away and rest your eyes.";

export function generateMetadata(): Metadata {
  return subpageMetadata({ path: "/looking-away/", title, description });
}

export default function LookingAway() {
  return (
    <AppLanding
      eyebrow="Desktop app · Open beta"
      name="just b looking away"
      lede="A butterfly visits your screen every 20 minutes to remind you to look far away and rest your eyes. Then it leaves you alone."
      chips={["Desktop", "Open beta", "Runs in the background"]}
      notifyHref={mail("Notify me: just b looking away (butterfly app beta)", "Please add me to the just b looking away beta list.\n\nName:\nComputer (Mac or Windows):")}
      notifyLabel="Notify me"
      notifyNote="This opens an email to me, already labelled for the butterfly app. Add your name, send it, and you are on the beta list."
      notifyTag="looking-away"
      ctaId="notify-looking-away"
      accent="var(--sky)"
      points={[
        { title: "Every 20 minutes", body: "A small visitor crosses your screen as the cue to look up and focus on something far away.", bg: "var(--blush)", shadow: "var(--pink)" },
        { title: "Quiet by design", body: "It runs in the background while you work. No dashboard to check and nothing to set up each day.", bg: "var(--mint)", shadow: "var(--green)" },
        { title: "Still in beta", body: "It is early. Tell me what works, what annoys you, and which animal should visit next.", bg: "var(--yellow)", shadow: "var(--accent)" },
      ]}
    />
  );
}
