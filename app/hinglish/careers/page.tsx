import CareersView from "@/components/views/CareersView";
import { pageMetadata } from "@/lib/pageMetadata";

// Re-fetches from Sanity at most once a minute so Studio edits reach the
// live site without a full redeploy.
export const revalidate = 60;

export const generateMetadata = () => pageMetadata("careers", "/careers", "hi");

export default function HinglishCareersPage() {
  return <CareersView lang="hi" />;
}
