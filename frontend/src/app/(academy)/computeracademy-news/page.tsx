import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/full/computeracademy-news";

export const metadata = pageMetadata("/computeracademy-news");

export default function Page() {
  return (
    <ManagedCollection
      section="academy"
      kind="news"
      fallback={<FallbackPage />}
    />
  );
}
