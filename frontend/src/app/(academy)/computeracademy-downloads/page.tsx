import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/full/computeracademy-downloads";

export const metadata = pageMetadata("/computeracademy-downloads");

export default function Page() {
  return (
    <ManagedCollection
      section="academy"
      kind="downloads"
      fallback={<FallbackPage />}
    />
  );
}
