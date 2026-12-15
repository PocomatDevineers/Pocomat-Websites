import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/pages/PortfolioPage";

export const metadata = pageMetadata("/pocomatdevineers-portfolio");

export default function Page() {
  return (
    <ManagedCollection
      section="devineers"
      kind="portfolio"
      fallback={<FallbackPage />}
    />
  );
}
