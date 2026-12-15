import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/full/computeracademy-courses";

export const metadata = pageMetadata("/computeracademy-courses");

export default function Page() {
  return (
    <ManagedCollection
      section="academy"
      kind="courses"
      fallback={<FallbackPage />}
    />
  );
}
