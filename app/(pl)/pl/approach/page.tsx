import ApproachView, { approachMetadata } from "@/views/Approach";

export const generateMetadata = () => approachMetadata("pl");

export default function Page() {
  return <ApproachView locale="pl" />;
}
