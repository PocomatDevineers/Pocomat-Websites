import { pageMetadata } from "@/lib/seo";
import { ManagedCollection } from "@/website/content/ContentProvider";
import FallbackPage from "@/website/Components/pages/CoursesPage";

export const metadata = pageMetadata("/pocomatdevineers-courses");

export default function Page() {
  return (
    <ManagedCollection
      section="devineers"
      kind="courses"
      fallback={<FallbackPage />}
    />
  );
}
