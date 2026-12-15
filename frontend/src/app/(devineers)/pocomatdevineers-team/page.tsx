import { pageMetadata } from "@/lib/seo";
import PageView from "@/website/Components/pages/TeamPage";

export const metadata = pageMetadata("/pocomatdevineers-team");

export default function Page() {
  return <PageView />;
}
