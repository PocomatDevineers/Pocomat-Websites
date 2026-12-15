import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "accounting-courses": () => import("@/website/Components/full/computeracademy-course--accounting-courses"),
  "database-management": () => import("@/website/Components/full/computeracademy-course--database-management"),
  "diploma-computer": () => import("@/website/Components/full/computeracademy-course--diploma-computer"),
  "loksewa-computer": () => import("@/website/Components/full/computeracademy-course--loksewa-computer"),
  "office-reception": () => import("@/website/Components/full/computeracademy-course--office-reception"),
  "professional-computer": () => import("@/website/Components/full/computeracademy-course--professional-computer"),
};

export function generateStaticParams() {
  return Object.keys(loaders).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata("/computeracademy-course/" + slug.toLowerCase());
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const load = loaders[slug.toLowerCase()];
  if (!load) notFound();
  const View = dynamic(load);
  return <View />;
}
