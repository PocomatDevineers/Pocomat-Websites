import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderPageHead } from "../../Pocomat-Backend/dist/lib/seo.js";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "website/dist");
const pages = JSON.parse(
  fs.readFileSync(path.join(root, "website/src/seo/routes.json"), "utf8"),
);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const site =
  process.env.SITE_URL || process.env.VITE_SITE_URL || "https://pocomat.com";
for (const page of pages) {
  const file =
    page.path === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, page.path.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, renderPageHead(template, page.path, pages, site));
}
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .map((page) => `<url><loc>${new URL(page.path, site).href}</loc></url>`)
      .join("") +
    "</urlset>",
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", site).href}\n`,
);
console.log(`Wrote canonical HTML for ${pages.length} pages.`);
