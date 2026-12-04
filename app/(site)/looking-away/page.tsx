import { LookingAwayView, lookingAwayMetadata } from "@/views/Apps";

export const generateMetadata = () => lookingAwayMetadata("en");

export default function Page() {
  return <LookingAwayView locale="en" />;
}
