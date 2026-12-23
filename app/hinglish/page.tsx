import HomeView from "@/components/views/HomeView";
import { pageMetadata } from "@/lib/pageMetadata";

// Re-fetches from Sanity at most once a minute so Studio edits reach the
// live site without a full redeploy.
export const revalidate = 60;

export const generateMetadata = () => pageMetadata("home", "/", "hi");

export default function HinglishHome() {
  return <HomeView lang="hi" />;
}
