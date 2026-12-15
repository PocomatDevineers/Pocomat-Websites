import type { Metadata } from "next";
import { Layout } from "@/website/Components/layout/Layout";
import NotFoundPage from "@/website/Components/pages/NotFoundPage";

export const metadata: Metadata = {
  title: "Page not found | POCOMAT",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Layout>
      <NotFoundPage />
    </Layout>
  );
}
