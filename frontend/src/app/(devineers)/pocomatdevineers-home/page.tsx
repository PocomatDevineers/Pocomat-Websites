import { pageMetadata } from "@/lib/seo";
import PageView from "@/website/Components/pages/HomePage";

export const metadata = pageMetadata("/pocomatdevineers-home");

export default function Page() {
  return <PageView />;
}
