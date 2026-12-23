import PortfolioView from "@/components/views/PortfolioView";
import { pageMetadata } from "@/lib/pageMetadata";

// Re-fetches from Sanity at most once a minute so Studio edits reach the
// live site without a full redeploy.
export const revalidate = 60;

export const generateMetadata = () => pageMetadata("portfolio", "/portfolio", "en");

export default function PortfolioPage() {
  return <PortfolioView lang="en" />;
}
