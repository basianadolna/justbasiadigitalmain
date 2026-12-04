import SiteShell from "@/components/SiteShell";
import { rootMetadata, viewport } from "@/lib/seo";

export const revalidate = 3600;

export const generateMetadata = () => rootMetadata("pl");
export { viewport };

// Polish version of the site. Same pages and components, rendered with lang="pl".
export default function PolishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="pl">{children}</SiteShell>;
}
