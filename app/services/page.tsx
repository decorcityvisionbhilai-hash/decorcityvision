import ServicesView from "@/components/views/ServicesView";
import { pageMetadata } from "@/lib/pageMetadata";

// Re-fetches from Sanity at most once a minute so Studio edits reach the
// live site without a full redeploy.
export const revalidate = 60;

export const generateMetadata = () => pageMetadata("services", "/services", "en");

export default function ServicesPage() {
  return <ServicesView lang="en" />;
}
