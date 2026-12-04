import ApproachView, { approachMetadata } from "@/views/Approach";

export const generateMetadata = () => approachMetadata("en");

export default function Page() {
  return <ApproachView locale="en" />;
}
