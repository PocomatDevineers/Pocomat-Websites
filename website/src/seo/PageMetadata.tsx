import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import pages from "./routes.json";
const siteUrl = import.meta.env.VITE_SITE_URL || "https://pocomat.com";
export function PageMetadata() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const page = pages.find((page) => page.path === path);
    const canonical = new URL(path, siteUrl);
    canonical.search = "";
    canonical.hash = "";
    const existing = [
      ...document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
    ];
    const link = existing.shift() || document.createElement("link");
    existing.forEach((el) => el.remove());
    link.rel = "canonical";
    link.href = canonical.href;
    if (!link.parentNode) document.head.append(link);
    document.title = pathname.startsWith("/admin")
      ? "POCOMAT Admin"
      : page?.title || "Page not found | POCOMAT";
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!page) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.append(robots);
      }
      robots.content = "noindex, follow";
    } else robots?.remove();
  }, [pathname]);
  return null;
}
