import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/pages/NewsPage";

export const metadata = pageMetadata("/pocomatdevineers-news");

export default function Page() {
  return (
    <ManagedCollection
      section="devineers"
      kind="news"
      fallback={<FallbackPage />}
    />
  );
}
