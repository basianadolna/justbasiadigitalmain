import JournalingView, { journalingMetadata } from "@/views/Journaling";

export const generateMetadata = () => journalingMetadata("pl");

export default function Page() {
  return <JournalingView locale="pl" />;
}
