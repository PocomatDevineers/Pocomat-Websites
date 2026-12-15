import { pageMetadata } from "@/lib/seo";
import PageView from "@/website/Components/pages/QuotePage";

export const metadata = pageMetadata("/pocomatdevineers-quote");

export default function Page() {
  return <PageView />;
}
