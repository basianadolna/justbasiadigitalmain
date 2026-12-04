import ColorsView, { colorsMetadata } from "@/views/Colors";

export const generateMetadata = () => colorsMetadata("en");

export default function Page() {
  return <ColorsView locale="en" />;
}
