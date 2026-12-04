import ResourcesView, { resourcesMetadata } from "@/views/Resources";

export const generateMetadata = () => resourcesMetadata("en");

export default function Page() {
  return <ResourcesView locale="en" />;
}
