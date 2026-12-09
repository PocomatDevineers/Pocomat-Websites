import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "website/package.json"));
const { parseFragment, serialize } = await import(require.resolve("parse5"));
const input = path.join(root, "reference-captures");
const output = path.join(root, "website/public/reference-pages");
fs.mkdirSync(output, { recursive: true });
const assets = JSON.parse(
  fs.readFileSync(path.join(input, "assets.json"), "utf8"),
);
const assetMap = new Map(assets.map((a) => [a.url, a.local]));
const rewrite = (url) =>
  assetMap.get(new URL(url, "https://pocomat.com").href) || url;
fs.copyFileSync(
  path.join(root, "website/src/styles/reference.css"),
  path.join(output, "reference.css"),
);
const captureFiles = [
  ...fs
    .readdirSync(input)
    .filter((n) => n.endsWith(".json"))
    .map((n) => ({ file: path.join(input, n), name: n })),
  ...fs
    .readdirSync(path.join(input, "full"))
    .filter((n) => n.endsWith(".json"))
    .map((n) => ({ file: path.join(input, "full", n), name: "full-" + n })),
];
for (const { file, name } of captureFiles) {
  const capture = JSON.parse(fs.readFileSync(file, "utf8"));
  if (typeof capture.html !== "string") continue;
  const fragment = parseFragment(capture.html);
  const walk = (node) => {
    for (const attr of node.attrs || []) {
      if (node.tagName === "img" && attr.name === "src")
        attr.value = rewrite(attr.value);
      if (attr.name === "style")
        attr.value = attr.value.replace(
          /url\(["']?([^"')]+)["']?\)/g,
          (all, url) => all.replace(url, rewrite(url)),
        );
    }
    for (const child of node.childNodes || []) walk(child);
  };
  walk(fragment);
  let html = serialize(fragment);
  fs.writeFileSync(
    path.join(output, name.replace(".json", ".html")),
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/reference-pages/reference.css"><title>Captured Pocomat reference</title></head><body><div id="root">${html}</div></body></html>`,
  );
}

const pages = JSON.parse(
  fs.readFileSync(path.join(input, "full-routes.json"), "utf8"),
).map((r) => ({
  label:
    r.path === "/" ? "Pocomat group" : r.path.slice(1).replaceAll("-", " "),
  route: r.path,
  capture: "full-" + r.file,
}));
for (const key of [
  "home",
  "about",
  "courses",
  "services",
  "team",
  "portfolio",
  "news",
  "contact",
  "enroll",
  "quote",
])
  pages.push({
    label: "Devineers " + key,
    route: "/pocomatdevineers-" + key,
    capture: key,
  });
for (const slug of [
  "web-development",
  "ui-ux-design",
  "graphic-design",
  "seo-optimization",
  "custom-app-dev",
  "ecommerce-solutions",
])
  pages.push({
    label: "Devineers course " + slug,
    route: "/pocomatdevineers-course/" + slug,
    capture: "course-" + slug,
  });
for (const slug of [
  "website-making",
  "ui-ux-design",
  "seo-optimization",
  "graphic-design",
  "logo-design",
  "basic-web-services",
])
  pages.push({
    label: "Devineers service " + slug,
    route: "/pocomatdevineers-services?service=" + slug,
    capture: "service-" + slug,
  });
fs.writeFileSync(
  path.join(root, "website/public/reference-compare.html"),
  `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pocomat reference comparison</title><style>body{margin:0;font:14px system-ui;background:#edf1ef;color:#13251a}header{padding:12px 18px;background:#fff;position:sticky;top:0;z-index:2;display:flex;gap:12px;align-items:center;flex-wrap:wrap}button,select{font:inherit;padding:7px 12px;border:1px solid #b9c9bf;background:white;border-radius:7px;cursor:pointer}main{display:flex;gap:20px;padding:20px;width:max-content}section{background:#fff;padding:10px;border-radius:8px}h2{font-size:14px;margin:0 0 10px}iframe{display:block;width:375px;height:1200px;border:1px solid #9aaca1;background:#fff}</style></head><body><header><strong>Reference / rebuild</strong><button data-width="375">375 px</button><button data-width="768">768 px</button><button data-width="1024">1024 px</button><button id="isolate">Rebuild only</button><select id="page">${pages.map((p, i) => `<option value="${i}">${p.label}</option>`).join("")}</select></header><main><section><h2>Captured reference</h2><iframe title="Captured reference" id="source"></iframe></section><section><h2>Local rebuild</h2><iframe title="Local rebuild" id="rebuilt"></iframe></section></main><script>const pages=${JSON.stringify(pages)};document.querySelectorAll('iframe').forEach(frame=>frame.addEventListener('load',()=>{const style=frame.contentDocument.createElement('style');style.textContent='*,*::before,*::after{animation:none!important;transition:none!important}';frame.contentDocument.head.append(style);}));document.querySelectorAll('[data-width]').forEach(button=>button.addEventListener('click',()=>document.querySelectorAll('iframe').forEach(frame=>frame.style.width=button.dataset.width+'px')));document.querySelector('#isolate').addEventListener('click',()=>{const panel=document.querySelector('#source').parentElement;panel.hidden=!panel.hidden;});function load(){const page=pages[Number(document.querySelector('#page').value)];document.querySelector('#source').src='/reference-pages/'+page.capture+'.html';document.querySelector('#rebuilt').src=page.route;}document.querySelector('#page').addEventListener('change',load);load();</script></body></html>`,
);
