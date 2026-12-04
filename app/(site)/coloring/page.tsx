import { ColoringView, coloringMetadata } from "@/views/Apps";

export const generateMetadata = () => coloringMetadata("en");

export default function Page() {
  return <ColoringView locale="en" />;
}
