import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  french: () => import("@/website/Components/full/abroadstudy-language--french"),
  german: () => import("@/website/Components/full/abroadstudy-language--german"),
  japanese: () => import("@/website/Components/full/abroadstudy-language--japanese"),
  korean: () => import("@/website/Components/full/abroadstudy-language--korean"),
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
  return pageMetadata("/abroadstudy-language/" + slug.toLowerCase());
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
