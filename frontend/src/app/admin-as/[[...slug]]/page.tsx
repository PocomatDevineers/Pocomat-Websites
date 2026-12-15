import { Suspense } from "react";
import { adminMetadata } from "@/lib/seo";
import AdminApp from "@/admin/AdminApp";

export const metadata = adminMetadata;

export default function Page() {
  return (
    <Suspense fallback={<div className="pc-admin-loading">Loading admin…</div>}>
      <AdminApp />
    </Suspense>
  );
}
