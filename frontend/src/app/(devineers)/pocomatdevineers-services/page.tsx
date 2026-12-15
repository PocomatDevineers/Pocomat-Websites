import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/pages/ServicesPage";

export const metadata = pageMetadata("/pocomatdevineers-services");

export default function Page() {
  return (
    <ManagedCollection
      section="devineers"
      kind="services"
      fallback={<FallbackPage />}
    />
  );
}
