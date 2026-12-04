import ResourcesView, { resourcesMetadata } from "@/views/Resources";

export const generateMetadata = () => resourcesMetadata("pl");

export default function Page() {
  return <ResourcesView locale="pl" />;
}
