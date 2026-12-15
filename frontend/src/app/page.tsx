import { pageMetadata } from "@/lib/seo";
import GroupPage from "@/website/Components/full/group";

export const metadata = pageMetadata("/");

export default function Page() {
  return <GroupPage />;
}
