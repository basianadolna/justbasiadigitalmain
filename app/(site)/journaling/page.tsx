import JournalingView, { journalingMetadata } from "@/views/Journaling";

export const generateMetadata = () => journalingMetadata("en");

export default function Page() {
  return <JournalingView locale="en" />;
}
