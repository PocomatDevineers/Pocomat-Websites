import { pageMetadata } from "@/lib/seo";
import PageView from "@/website/Components/full/academy-home";

export const metadata = pageMetadata("/computeracademy-home");

export default function Page() {
  return <PageView />;
}
