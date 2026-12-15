import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/full/abroadstudy-news";

export const metadata = pageMetadata("/abroadstudy-news");

export default function Page() {
  return (
    <ManagedCollection
      section="study"
      kind="news"
      fallback={<FallbackPage />}
    />
  );
}
