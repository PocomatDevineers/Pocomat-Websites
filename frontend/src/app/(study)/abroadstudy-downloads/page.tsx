import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/full/abroadstudy-downloads";

export const metadata = pageMetadata("/abroadstudy-downloads");

export default function Page() {
  return (
    <ManagedCollection
      section="study"
      kind="downloads"
      fallback={<FallbackPage />}
    />
  );
}
