import { pageMetadata } from "@/lib/seo";
import PageView from "@/website/Components/full/computeracademy-about";

export const metadata = pageMetadata("/computeracademy-about");

export default function Page() {
  return <PageView />;
}
