import { pageMetadata } from "@/lib/seo";
import PageView from "@/website/Components/pages/AboutPage";

export const metadata = pageMetadata("/pocomatdevineers-about");

export default function Page() {
  return <PageView />;
}
