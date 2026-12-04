import { LookingAwayView, lookingAwayMetadata } from "@/views/Apps";

export const generateMetadata = () => lookingAwayMetadata("pl");

export default function Page() {
  return <LookingAwayView locale="pl" />;
}
