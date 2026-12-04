import SiteShell from "@/components/SiteShell";
import { rootMetadata, viewport } from "@/lib/seo";

export const revalidate = 3600;

export const generateMetadata = () => rootMetadata("en");
export { viewport };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
