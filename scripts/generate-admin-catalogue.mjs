import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."),
  require = createRequire(path.join(root, "website/package.json"));
const { parseFragment } = await import(require.resolve("parse5"));
const dir = path.join(root, "reference-captures");
const assets = new Map(
  JSON.parse(fs.readFileSync(path.join(dir, "assets.json"))).map((x) => [
    x.url,
    x.local,
  ]),
);
const routes = JSON.parse(
  fs.readFileSync(path.join(root, "website/src/seo/routes.json")),
);
const full = JSON.parse(fs.readFileSync(path.join(dir, "full-routes.json")));
const all = (n) => [n, ...(n.childNodes || []).flatMap(all)];
const txt = (n) =>
  n.nodeName === "#text" ? n.value : (n.childNodes || []).map(txt).join("");
const attr = (n, k) => n.attrs?.find((a) => a.name === k)?.value;
const selector = (n) => {
  const parts = [];
  while (n && n.tagName !== "main") {
    const siblings = (n.parentNode?.childNodes || []).filter((x) => x.tagName);
    parts.unshift(n.tagName + ":nth-child(" + (siblings.indexOf(n) + 1) + ")");
    n = n.parentNode;
  }
  return parts.join(">");
};
const catalogue = [];
const collections = {};
let seeds = {
  news: { academy: [], study: [], devineers: [] },
  team: { devineers: [] },
  portfolio: { devineers: [] },
};
const normalize = (u) => {
  if (!u) return "";
  let url = new URL(u, "https://pocomat.com");
  return (
    assets.get(url.href) ||
    (url.hostname === "pocomat.com" ? url.pathname + url.search + url.hash : u)
  );
};
for (const slug of [
  "website-making",
  "ui-ux-design",
  "seo-optimization",
  "graphic-design",
  "logo-design",
  "basic-web-services",
])
  routes.push({
    path: "/pocomatdevineers-services?service=" + slug,
    title: "Service · " + slug.replaceAll("-", " ") + " | POCOMAT",
  });
for (const route of routes) {
  const f = full.find((r) => r.path === route.path);
  const key = f
    ? path.join("full", f.file)
    : route.path.includes("?service=")
      ? "service-" + route.path.split("?service=")[1]
      : route.path
          .replace("/pocomatdevineers-course/", "course-")
          .replace("/pocomatdevineers-", "");
  const capture = JSON.parse(fs.readFileSync(path.join(dir, key + ".json")));
  const main = all(parseFragment(capture.html)).find(
    (n) => n.tagName === "main",
  );
  const section = route.path.startsWith("/computeracademy")
    ? "academy"
    : route.path.startsWith("/abroadstudy")
      ? "study"
      : route.path === "/"
        ? "group"
        : "devineers";
  const fields = [],
    counts = {};
  for (const node of all(main).slice(1)) {
    if (!node.tagName) continue;
    const tag = node.tagName,
      index = counts[tag] || 0;
    counts[tag] = index + 1;
    const children = (node.childNodes || []).filter((n) => n.tagName);
    if (
      [
        "h1",
        "h2",
        "h3",
        "h4",
        "p",
        "span",
        "li",
        "label",
        "button",
        "a",
      ].includes(tag) &&
      !children.length &&
      /[a-zA-Z]/.test(txt(node))
    ) {
      fields.push({
        selector: selector(node),
        id: `${tag}:${index}:text`,
        tag,
        index,
        attribute: "text",
        value: txt(node),
        label: `${tag.toUpperCase()} · ${txt(node).trim().slice(0, 90)}`,
      });
    }
    if (
      [
        "h1",
        "h2",
        "h3",
        "h4",
        "p",
        "span",
        "li",
        "label",
        "button",
        "a",
      ].includes(tag) &&
      children.length
    ) {
      const textNodes = (node.childNodes || []).filter(
        (n) => n.nodeName === "#text",
      );
      textNodes.forEach((child, part) => {
        if (/[a-zA-Z]/.test(child.value))
          fields.push({
            selector: selector(node),
            id: `${tag}:${index}:textNode:${part}`,
            tag,
            index,
            attribute: `textNode:${part}`,
            value: child.value,
            label: `${tag.toUpperCase()} · ${child.value.trim().slice(0, 90)}`,
          });
      });
    }
    const bg = /url\(["']?([^"')]+)["']?\)/.exec(attr(node, "style") || "");
    if (bg)
      fields.push({
        selector: selector(node),
        id: `${tag}:${index}:backgroundImage`,
        tag,
        index,
        attribute: "backgroundImage",
        value: normalize(bg[1]),
        label: "Background image",
      });
    if (tag === "img")
      for (const attribute of ["src", "alt"])
        fields.push({
          selector: selector(node),
          id: `img:${index}:${attribute}`,
          tag,
          index,
          attribute,
          value:
            attribute === "src"
              ? normalize(attr(node, "src"))
              : attr(node, "alt") || "",
          label: `Image ${index + 1} ${attribute} · ${attr(node, "alt") || ""}`,
        });
    if (tag === "a" && attr(node, "href"))
      fields.push({
        selector: selector(node),
        id: `a:${index}:href`,
        tag,
        index,
        attribute: "href",
        value: normalize(attr(node, "href")),
        label: `Link · ${txt(node).trim().slice(0, 70)}`,
      });
  }
  catalogue.push({ path: route.path, title: route.title, section, fields });
  if (route.path.endsWith("-news")) {
    for (const h of all(main).filter((n) => n.tagName === "h3")) {
      let card = h.parentNode;
      while (card.parentNode && !attr(card, "class")?.includes("group"))
        card = card.parentNode;
      const nodes = all(card),
        image = nodes.find((n) => n.tagName === "img"),
        p = nodes.find((n) => n.tagName === "p");
      seeds.news[section].push({
        id: "original-" + seeds.news[section].length,
        title: txt(h),
        description: p ? txt(p) : "",
        image: normalize(attr(image || {}, "src")),
        category: "General",
        date: "2026-07-23",
        status: "published",
      });
    }
  }
  if (route.path === "/pocomatdevineers-team") {
    for (const h of all(main).filter((n) => n.tagName === "h3")) {
      let card = h.parentNode;
      while (card.parentNode && !all(card).some((n) => n.tagName === "img"))
        card = card.parentNode;
      const ns = all(card),
        image = ns.find((n) => n.tagName === "img"),
        p = ns.find((n) => n.tagName === "p");
      if (image)
        seeds.team.devineers.push({
          id: "original-" + seeds.team.devineers.length,
          title: txt(h),
          description: p ? txt(p) : "",
          image: normalize(attr(image, "src")),
          status: "published",
        });
    }
  }
  if (route.path === "/pocomatdevineers-portfolio") {
    for (const h of all(main).filter((n) => n.tagName === "h3")) {
      let card = h.parentNode;
      while (card.parentNode && !all(card).some((n) => n.tagName === "img"))
        card = card.parentNode;
      const ns = all(card),
        image = ns.find((n) => n.tagName === "img"),
        p = ns.find((n) => n.tagName === "p");
      if (image)
        seeds.portfolio.devineers.push({
          id: "original-" + seeds.portfolio.devineers.length,
          title: txt(h),
          description: p ? txt(p) : "",
          image: normalize(attr(image, "src")),
          category: "Websites",
          url: txt(h) === "Pocomat" ? "/" : "https://pacificbarista.com.np/",
          status: "published",
        });
    }
  }
}
for (const kind of ["news", "downloads", "team", "portfolio", "testimonials"])
  for (const section of ["academy", "study", "devineers"])
    collections[`${section}:${kind}`] = {
      managed: false,
      items: seeds[kind]?.[section] || [],
    };
fs.writeFileSync(
  path.join(root, "server/content/catalogue.json"),
  JSON.stringify(catalogue, null, 2),
);
fs.writeFileSync(
  path.join(root, "server/content/seed.json"),
  JSON.stringify(
    {
      revision: 0,
      pages: {},
      collections,
      certificates: [],
      certificatesInitialized: false,
      media: [],
      audit: [],
    },
    null,
    2,
  ),
);
console.log(
  `Admin catalogue: ${catalogue.length} pages, ${catalogue.reduce((n, p) => n + p.fields.length, 0)} editable fields.`,
);
