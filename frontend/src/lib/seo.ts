import type { Metadata } from "next";
import routes from "@/website/seo/routes.json";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pocomat.com";

export function pageMetadata(routePath: string): Metadata {
  const normalized = routePath.toLowerCase().replace(/\/+$/, "") || "/";
  const entry = routes.find((r) => r.path === normalized);
  return {
    title: entry?.title || "POCOMAT",
    alternates: {
      canonical: new URL(normalized, SITE_URL).href,
    },
  };
}

export const adminMetadata: Metadata = {
  title: "POCOMAT Admin",
  robots: { index: false, follow: false },
};
