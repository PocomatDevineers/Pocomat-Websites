import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  europe: () => import("@/website/Components/full/abroadstudy-destination--Europe"),
  uk: () => import("@/website/Components/full/abroadstudy-destination--UK"),
  australia: () => import("@/website/Components/full/abroadstudy-destination--australia"),
  canada: () => import("@/website/Components/full/abroadstudy-destination--canada"),
  japan: () => import("@/website/Components/full/abroadstudy-destination--japan"),
  usa: () => import("@/website/Components/full/abroadstudy-destination--usa"),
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
  return pageMetadata("/abroadstudy-destination/" + slug.toLowerCase());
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
