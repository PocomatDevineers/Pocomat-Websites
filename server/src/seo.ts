export interface PageMeta {
  path: string;
  title: string;
}
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
export function renderPageHead(
  template: string,
  pathname: string,
  pages: PageMeta[],
  siteUrl = "https://pocomat.com",
) {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const page = pages.find((page) => page.path === path);
  const canonical = new URL(path, siteUrl);
  canonical.search = "";
  canonical.hash = "";
  const html = template
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, "")
    .replace(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/gi, "")
    .replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escape(page?.title || (path.startsWith("/admin") ? "POCOMAT Admin" : "Page not found | POCOMAT"))}</title>`,
    );
  return html.replace(
    "</head>",
    `<link rel="canonical" href="${escape(canonical.href)}">${page ? "" : '<meta name="robots" content="noindex, follow">'}</head>`,
  );
}
