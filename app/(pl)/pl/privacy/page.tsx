import PrivacyView, { privacyMetadata } from "@/views/Privacy";

export const generateMetadata = () => privacyMetadata("pl");

export default function Page() {
  return <PrivacyView locale="pl" />;
}
