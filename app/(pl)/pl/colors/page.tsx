import ColorsView, { colorsMetadata } from "@/views/Colors";

export const generateMetadata = () => colorsMetadata("pl");

export default function Page() {
  return <ColorsView locale="pl" />;
}
