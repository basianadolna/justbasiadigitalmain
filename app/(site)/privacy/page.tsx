import PrivacyView, { privacyMetadata } from "@/views/Privacy";

export const generateMetadata = () => privacyMetadata("en");

export default function Page() {
  return <PrivacyView locale="en" />;
}
