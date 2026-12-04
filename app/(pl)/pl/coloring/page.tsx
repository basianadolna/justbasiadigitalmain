import { ColoringView, coloringMetadata } from "@/views/Apps";

export const generateMetadata = () => coloringMetadata("pl");

export default function Page() {
  return <ColoringView locale="pl" />;
}
