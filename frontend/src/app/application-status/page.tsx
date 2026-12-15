import { pageMetadata } from "@/lib/seo";
import ApplicationStatusPage from "@/website/Components/pages/ApplicationStatusPage";

export const metadata = pageMetadata("/application-status");

export default function Page() {
  return <ApplicationStatusPage />;
}
