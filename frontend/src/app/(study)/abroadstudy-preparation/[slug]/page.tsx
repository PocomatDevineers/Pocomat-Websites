import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";

const loaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  gre: () => import("@/website/Components/full/abroadstudy-preparation--gre"),
  ielts: () => import("@/website/Components/full/abroadstudy-preparation--ielts"),
  nat: () => import("@/website/Components/full/abroadstudy-preparation--nat"),
  pte: () => import("@/website/Components/full/abroadstudy-preparation--pte"),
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
  return pageMetadata("/abroadstudy-preparation/" + slug.toLowerCase());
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
