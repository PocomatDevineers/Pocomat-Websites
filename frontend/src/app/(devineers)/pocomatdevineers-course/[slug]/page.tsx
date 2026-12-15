import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "web-development": () => import("@/website/Components/courses/web-development"),
  "ui-ux-design": () => import("@/website/Components/courses/ui-ux-design"),
  "graphic-design": () => import("@/website/Components/courses/graphic-design"),
  "seo-optimization": () => import("@/website/Components/courses/seo-optimization"),
  "custom-app-dev": () => import("@/website/Components/courses/custom-app-dev"),
  "ecommerce-solutions": () => import("@/website/Components/courses/ecommerce-solutions"),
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
  return pageMetadata("/pocomatdevineers-course/" + slug.toLowerCase());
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
