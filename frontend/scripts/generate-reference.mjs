// Generate editable React markup from the inspected public page structure.
// It preserves element order, classes, icons and image queries without a redesign.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(root, "website/package.json"));
const { parseFragment, serializeOuter } = await import(
  require.resolve("parse5")
);
const input = path.join(root, "reference-captures");
const src = path.join(root, "website/src");
const captures = Object.fromEntries(
  fs
    .readdirSync(input)
    .filter((f) => f.endsWith(".json") && f !== "actions.json")
    .map((f) => [
      f.slice(0, -5),
      JSON.parse(fs.readFileSync(path.join(input, f), "utf8")),
    ])
    .filter(([, data]) => typeof data.html === "string"),
);
// Additional public sections are kept separate from the original Devineers captures.
const fullDir = path.join(input, "full");
for (const file of fs.readdirSync(fullDir).filter((f) => f.endsWith(".json"))) {
  const data = JSON.parse(fs.readFileSync(path.join(fullDir, file), "utf8"));
  if (typeof data.html === "string")
    captures["full-" + file.slice(0, -5)] = data;
}
const disclosures = JSON.parse(
  fs.readFileSync(path.join(fullDir, "disclosures.json"), "utf8"),
);
const academyCourses = {
  "Professional Computer Course": "professional-computer",
  "Diploma In Computer": "diploma-computer",
  "Diploma In Computer Application": "diploma-computer",
  "Accounting Courses": "accounting-courses",
  "Database Management": "database-management",
  "LokSewa Computer Course": "loksewa-computer",
  "Special Office Reception": "office-reception",
};
const attrs = (n) =>
  Object.fromEntries((n.attrs || []).map((a) => [a.name, a.value]));
const text = (n) =>
  n.nodeName === "#text" ? n.value : (n.childNodes || []).map(text).join("");
const all = (n) => [n, ...(n.childNodes || []).flatMap(all)];
const elements = (n) => (n.childNodes || []).filter((x) => x.tagName);
const tree = (name) => {
  const f = parseFragment(captures[name].html);
  return elements(f)[0];
};
const main = (name) => elements(tree(name)).find((n) => n.tagName === "main");
const j = JSON.stringify;
const write = (file, content) => {
  const p = path.join(src, file);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content + "\n");
};
const hash = (value) =>
  crypto.createHash("sha256").update(value).digest("hex").slice(0, 14);

const assets = new Map();
const statusFile = path.join(input, "asset-status.json");
const failedAssets = new Set(
  fs.existsSync(statusFile)
    ? JSON.parse(fs.readFileSync(statusFile, "utf8"))
        .filter(
          (x) =>
            x.status === "failed" && new URL(x.url).hostname !== "pocomat.com",
        )
        .map((x) => x.url)
    : [],
);
function asset(original) {
  if (!original || original.startsWith("data:")) return original;
  const url = new URL(original, "https://pocomat.com").href;
  if (failedAssets.has(url)) return original;
  if (!assets.has(url)) {
    const pathname = new URL(url).pathname;
    const ext =
      /\.(png|jpg|jpeg|webp|avif|svg|gif|ico)$/i.exec(pathname)?.[0] ||
      (url.includes("/s2/favicons") ? ".png" : ".jpg");
    assets.set(url, `/assets/reference/${hash(url)}${ext}`);
  }
  return assets.get(url);
}
function imageUrls(value) {
  return value.replace(
    /url\((?:"|')?([^"')]+)(?:"|')?\)/g,
    (_, url) => `url("${asset(url)}")`,
  );
}
const attrNames = {
  class: "className",
  for: "htmlFor",
  inputmode: "inputMode",
  maxlength: "maxLength",
  referrerpolicy: "referrerPolicy",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-dasharray": "strokeDasharray",
  tabindex: "tabIndex",
  readonly: "readOnly",
  autofocus: "autoFocus",
  autocomplete: "autoComplete",
  frameborder: "frameBorder",
  allowfullscreen: "allowFullScreen",
};
const booleanAttrs = new Set([
  "required",
  "disabled",
  "readOnly",
  "autoFocus",
  "allowFullScreen",
  "multiple",
  "checked",
  "selected",
]);
const voidTags = new Set([
  "img",
  "input",
  "br",
  "hr",
  "meta",
  "link",
  "source",
  "wbr",
  "area",
  "base",
  "col",
  "embed",
  "param",
  "track",
]);
const icons = new Map();
const courseByTitle = {
  "Web Development": "web-development",
  "UI/UX Design": "ui-ux-design",
  "Graphic Design": "graphic-design",
  "SEO Optimization": "seo-optimization",
  "Custom App Development": "custom-app-dev",
  "E-Commerce Solutions": "ecommerce-solutions",
  "Advanced Web Development": "web-development",
  "Advanced UI/UX & Branding": "ui-ux-design",
};
const serviceByTitle = {
  "Website Making": "website-making",
  "UI/UX Design": "ui-ux-design",
  "SEO Optimization": "seo-optimization",
  "Graphic Design": "graphic-design",
  "Logo Design": "logo-design",
  "Basic Web Services": "basic-web-services",
};
const formFields = {
  contact: ["fullName", "email", "phone", "subject", "message"],
  enrollment: [
    "fullName",
    "phone",
    "email",
    "address",
    "qualification",
    "course",
    "preferredTime",
    "guardian",
    "notes",
  ],
  quote: [
    "fullName",
    "email",
    "phone",
    "service",
    "budget",
    "timeline",
    "details",
  ],
};
formFields["academy-enrollment"] = formFields.enrollment;
formFields["academy-contact"] = formFields.contact;
formFields["study-contact"] = [
  "fullName",
  "email",
  "phone",
  "location",
  "age",
  "message",
];
formFields["study-eligibility"] = [
  "fullName",
  "phone",
  "email",
  "qualification",
  "gpa",
  "completionYear",
  "destination",
  "intake",
  "takenTest",
  "testType",
  "score",
  "consent",
];
formFields["consultation"] = [
  "fullName",
  "phone",
  "email",
  "location",
  "preferredTime",
];
formFields["verification"] = ["certificate"];
const baseImports = `import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';\nimport { useEffect, useState } from 'react';\nimport { ManagedCollection } from '../../content/ContentProvider';\nimport { ReferenceIcon } from '../Common/Icon';\nimport { Button } from '../Common/Button';\nimport { ReferenceForm, Input, Textarea, Select } from '../Forms/RequestForm';\n`;

function styleObject(value) {
  const out = {};
  for (const rule of value.split(";")) {
    const split = rule.indexOf(":");
    if (split < 0) continue;
    let key = rule.slice(0, split).trim();
    let val = rule.slice(split + 1).trim();
    if (!key || !val) continue;
    if (!key.startsWith("--"))
      key = key
        .replace(/-([a-z])/g, (_, c) => c.toUpperCase())
        .replace(/^webkit/, "Webkit");
    if (val.includes("url(")) val = imageUrls(val);
    out[key] = val;
  }
  return out;
}

function jsx(n, ctx = {}) {
  if (n.nodeName === "#text") return n.value ? `{${j(n.value)}}` : "";
  if (!n.tagName) return "";
  if (n.tagName === "script") return "";
  if (n.tagName === "svg" && !ctx.icon) {
    const key = hash(serializeOuter(n));
    if (!icons.has(key)) icons.set(key, n);
    return `<ReferenceIcon name=${j(key)}/>`;
  }
  if (
    !ctx.managed &&
    n.tagName === "section" &&
    (ctx.page === "home" ||
      ctx.page === "academy-home" ||
      ctx.page === "abroad-home")
  ) {
    const heading = all(n).find(
      (x) =>
        ["h1", "h2"].includes(x.tagName) &&
        /^(Success Stories|Testimonials)$/.test(text(x).trim()),
    );
    if (heading)
      return `<ManagedCollection section=${j(ctx.section || "devineers")} kind="testimonials" inline fallback={${jsx(n, { ...ctx, managed: true })}}/>`;
  }
  if ((ctx.page === "home" || ctx.full) && n.tagName === "div") {
    const button = elements(n).find(
      (e) => e.tagName === "button" && attrs(e)["aria-expanded"] !== undefined,
    );
    if (button) {
      const key = hash(text(button));
      return `<FaqItem key=${j(key)} question=${j(text(button))} answer=${j(text(elements(n)[1]))}/>`;
    }
  }
  if (ctx.full && !ctx.disclosure && n.tagName === "div") {
    const button = elements(n).find(
      (e) => e.tagName === "button" && disclosures[text(e)],
    );
    if (button) {
      const question = text(button),
        opened = elements(parseFragment(disclosures[question]))[0];
      const closed = jsx(n, {
        ...ctx,
        disclosure: true,
        disclosureButton: true,
      });
      const open = jsx(opened, {
        ...ctx,
        disclosure: true,
        disclosureButton: true,
      });
      return `<Disclosure id=${j(hash(question))} closed={${closed}} opened={${open}}/>`;
    }
  }
  if (n.tagName === "form" && !ctx.insideForm) {
    const kind =
      ctx.kindOverride ||
      (ctx.page === "enroll"
        ? "enrollment"
        : ctx.page === "quote"
          ? "quote"
          : "contact");
    const props = { ...attrs(n) };
    const index = { value: 0 };
    return `<ReferenceForm kind=${j(kind)} className=${j(props.class || "")}><>${(n.childNodes || []).map((c) => jsx(c, { ...ctx, insideForm: true, kind, fieldIndex: index })).join("")}</></ReferenceForm>`;
  }
  let tag = n.tagName === "button" ? "Button" : n.tagName;
  let props = [];
  if (ctx.page?.startsWith("service-") && n.tagName === "section")
    props.push(
      `data-cms-page=${j("/pocomatdevineers-services?service=" + ctx.page.slice(8))}`,
    );
  const a = attrs(n);
  if (ctx.insideForm && ["input", "textarea", "select"].includes(tag)) {
    const key = formFields[ctx.kind][ctx.fieldIndex.value++];
    tag =
      tag === "input" ? "Input" : tag === "textarea" ? "Textarea" : "Select";
    props.push(`name=${j(key)}`);
    if (key === "course") props.push(`defaultValue={selectedCourse}`);
  }
  const isInternal =
    n.tagName === "a" &&
    ((a.href?.startsWith("/") && !a.href.startsWith("//")) ||
      a.href?.startsWith("https://pocomat.com/"));

  if (isInternal) tag = "Link";
  for (const [original, value] of Object.entries(a)) {
    if (
      original === "data-discover" ||
      original === "selected" ||
      (ctx.insideForm && original === "name")
    )
      continue;
    if (original === "value" && n.tagName === "input" && ctx.insideForm) {
      props.push(`defaultValue=${j(value)}`);
      continue;
    }
    let key = attrNames[original] || original;
    let v = value;
    if (original === "src" && n.tagName === "img") v = asset(value);
    if (original === "href" && isInternal) {
      key = "to";
      if (value.startsWith("https://pocomat.com"))
        v =
          new URL(value).pathname + new URL(value).search + new URL(value).hash;
    }
    if (original === "href" && value.startsWith("/") && !isInternal)
      v = new URL(value, "https://pocomat.com").href;
    if (original === "style") {
      props.push(`style={${j(styleObject(value))}}`);
      continue;
    }
    if (ctx.header && original === "class") {
      if (n.tagName === "a" && a.href?.startsWith("/pocomatdevineers")) {
        props.push(
          `className={headerClasses[pageKey]?.[${ctx.linkIndex.value++}] ?? ${j(value)}}`,
        );
        continue;
      }
      if (
        n.tagName === "div" &&
        value.includes("left-1/2") &&
        value.includes("opacity-0")
      ) {
        props.push(
          `className={${j(value.replace("opacity-0 scale-95 invisible", ""))} + (coursesOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible')}`,
        );
        continue;
      }
      if (
        n.tagName === "span" &&
        value.startsWith("cursor-pointer hover:text-green-600")
      ) {
        props.push(
          `className={pathname.includes('course')?${j(value.replace("text-gray-700", "text-green-600"))}:${j(value)}}`,
        );
        continue;
      }
      if (value.startsWith("lg:hidden overflow-hidden")) {
        props.push(
          `className=${j(value)} style={menuOpen?{maxHeight:'1000px',opacity:1}:undefined}`,
        );
        continue;
      }
      if (ctx.hamburgerSpan !== undefined && n.tagName === "span") {
        const index = ctx.hamburgerSpan.value++;
        props.push(
          `className=${j(value)} style={menuOpen?${j(index === 0 ? { transform: "translateY(8px) rotate(45deg)" } : index === 1 ? { opacity: 0 } : { transform: "translateY(-8px) rotate(-45deg)" })}:undefined}`,
        );
        continue;
      }
    }
    if (ctx.newHeader && original === "class") {
      const index = ctx.classIndex.value++;
      const fallback = `(headerClasses[pathname.toLowerCase()]?.[${index}] ?? ${j(value)})`;
      if (value.includes("left-1/2") && value.includes("opacity-0")) {
        props.push(
          `className={${fallback}.replace('opacity-0 scale-95 invisible',dropdown===${ctx.dropdown}?'opacity-100 scale-100 visible':'opacity-0 scale-95 invisible')}`,
        );
        continue;
      }
      props.push(`className={${fallback}}`);
      if (/^(?:lg|md):hidden overflow-hidden/.test(value))
        props.push(`style={menuOpen?{maxHeight:'1000px',opacity:1}:undefined}`);
      continue;
    }
    if (ctx.modal && n.tagName === "h3" && original === "class") {
      props.push(`className=${j(value)}`);
      continue;
    }
    if (ctx.full && ctx.insideForm && original === "disabled") continue;
    if (booleanAttrs.has(key)) props.push(`${key}={true}`);
    else if (
      ["maxLength", "rows", "tabIndex", "colSpan", "rowSpan"].includes(key)
    )
      props.push(`${key}={${Number(v)}}`);
    else props.push(`${key}=${j(v)}`);
  }
  if (ctx.header && n.tagName === "nav")
    props.push('aria-label="Main navigation"');
  if (ctx.header && n.tagName === "div" && a.class === "relative py-5 group")
    props.push(
      "onMouseEnter={()=>setCoursesOpen(true)} onMouseLeave={()=>setCoursesOpen(false)}",
    );
  if (ctx.header && n.tagName === "button" && a["aria-label"] === "Toggle menu")
    props.push("onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}");
  if (ctx.newHeader && n.tagName === "div" && a.class === "relative py-5 group")
    props.push(
      `onMouseEnter={()=>setDropdown(${ctx.groupIndex.value})} onMouseLeave={()=>setDropdown(null)} onFocus={()=>setDropdown(${ctx.groupIndex.value})}`,
    );
  if (
    ctx.newHeader &&
    n.tagName === "span" &&
    a.class?.startsWith("cursor-pointer")
  )
    props.push(
      `role="button" tabIndex={0} onClick={()=>setDropdown(${ctx.dropdown})} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')setDropdown(${ctx.dropdown})}}`,
    );
  if (
    ctx.newHeader &&
    n.tagName === "button" &&
    a["aria-label"] === "Toggle menu"
  )
    props.push("onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}");

  if (ctx.page === "group" && n.tagName === "a")
    props.push('data-group-card="true"');
  if (ctx.full && n.tagName === "button") {
    const label = text(n).trim(),
      detail = a["aria-label"]?.replace(
        /^View (?:(?:full )?details|syllabus) for /,
        "",
      );
    if (ctx.modal && (label === "Cancel" || !label))
      props.push(
        "onClick={closeModal}" +
          (!a.type ? ' type="button"' : "") +
          ' aria-label="Close consultation"',
      );
    else if (
      ctx.insideForm &&
      a.type === "button" &&
      ctx.kind === "academy-contact"
    )
      props.push(`data-subject=${j(label)}`);
    else if (detail && academyCourses[detail])
      props.push(
        `onClick={()=>navigate(${j("/computeracademy-course/" + academyCourses[detail])})}`,
      );
    else if (
      ctx.section === "academy" &&
      [
        "Enroll Now",
        "Book Appointment",
        "Schedule a Demo",
        "Begin Your Career Transformation",
      ].includes(label)
    )
      props.push(`onClick={()=>navigate('/computeracademy-enroll')}`);
    else if (ctx.section === "academy" && label === "Inquire Online")
      props.push(`onClick={()=>navigate('/computeracademy-contact')}`);
    else if (
      ctx.section === "study" &&
      [
        "Apply Now",
        "Book Appointment Desk",
        "Book A Seat Now",
        "Reserve Your Seat Spot",
      ].includes(label)
    )
      props.push(`onClick={()=>navigate('/abroadstudy-enroll')}`);
    else if (
      ctx.section === "study" &&
      [
        "Book Consultation",
        "Free Consultation",
        "Get In Touch",
        "Book Profile Assessment",
        "Book a Free Counselling Session",
      ].includes(label)
    )
      props.push(
        `onClick={()=>openModal(${j(label === "Book Profile Assessment" ? label : "Book Consultation")})}`,
      );
  }
  if (!ctx.full && n.tagName === "button") {
    const label = text(n).trim();
    const detail = a["aria-label"]?.replace(/^View (?:full )?details for /, "");
    if (detail && courseByTitle[detail])
      props.push(
        `onClick={()=>navigate(${j("/pocomatdevineers-course/" + courseByTitle[detail])})}`,
      );
    else if (label === "Book Appointment" || label === "Enroll Now")
      props.push(`onClick={()=>navigate('/pocomatdevineers-enroll')}`);
    else if (label === "View Our Portfolio")
      props.push(`onClick={()=>navigate('/pocomatdevineers-portfolio')}`);
    else if (label === "Send Inquiry")
      props.push(`onClick={()=>navigate('/pocomatdevineers-contact')}`);
    else if (label === "Back to All Services")
      props.push("onClick={()=>selectService(null)}");
    else if (ctx.page === "services") {
      const title = all(n).find((x) => x.tagName === "h3");
      const id = title && serviceByTitle[text(title)];
      if (id) props.push(`onClick={()=>selectService(${j(id)})}`);
    }
    if (
      ctx.page === "portfolio" &&
      [
        "Websites",
        "Mobile Apps",
        "Social Media Marketing",
        "Graphic Design",
        "Logo Design",
      ].includes(label)
    ) {
      const selected =
        "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-green-600 text-white shadow-md shadow-green-600/20";
      const other =
        "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-slate-600 border border-slate-200 hover:border-green-600 hover:text-green-600";
      props = props.filter((p) => !p.startsWith("className="));
      props.push(
        `className={category===${j(label)}?${j(selected)}:${j(other)}}`,
        `onClick={()=>setCategory(${j(label)})}`,
      );
    }
  }
  if (ctx.insideForm && n.tagName === "button" && a.type === "submit")
    tag = "SubmitButton";
  if (
    ctx.page === "portfolio-items" &&
    n.tagName === "div" &&
    a.class?.includes("cursor-pointer")
  ) {
    const title = all(n).find((element) => element.tagName === "h3");
    const destinations = {
      Pocomat: "https://pocomat.com/",
      PacificBarista: "https://pacificbarista.com.np/",
    };
    const destination = title && destinations[text(title)];
    if (destination)
      props.push(
        `onClick={()=>window.open(${j(destination)},'_blank','noopener,noreferrer')}`,
      );
  }
  if (
    ctx.page === "portfolio" &&
    a.class?.includes("grid grid-cols-1") &&
    all(n).some((x) => x.tagName === "img" && attrs(x).alt?.includes("preview"))
  ) {
    return `{category==='Websites'?${jsx(n, { ...ctx, page: "portfolio-items" })}:<PortfolioEmpty/>}`;
  }
  let childCtx = { ...ctx };
  if (
    ctx.newHeader &&
    n.tagName === "div" &&
    a.class === "relative py-5 group"
  ) {
    childCtx.dropdown = ctx.groupIndex.value++;
  }

  if (ctx.header && n.tagName === "button" && a["aria-label"] === "Toggle menu")
    childCtx.hamburgerSpan = { value: 0 };
  let children = (n.childNodes || []).map((c) => jsx(c, childCtx)).join("");
  if (ctx.modal && n.tagName === "h3") children = "{modalTitle}";
  if (n.tagName === "style") children = `{${j(text(n))}}`;
  if (n.tagName === "textarea" && ctx.insideForm) children = "";
  if (voidTags.has(n.tagName)) return `<${tag} ${props.join(" ")}/>`;
  return `<${tag} ${props.join(" ")}>${children}</${tag}>`;
}

const classMap = {};
for (const name of Object.keys(captures)) {
  const nav = elements(tree(name)).find((n) => n.tagName === "nav");
  if (nav)
    classMap[name] = all(nav)
      .filter(
        (n) =>
          n.tagName === "a" && attrs(n).href?.startsWith("/pocomatdevineers"),
      )
      .map((n) => attrs(n).class || "");
}
const homeRoot = tree("home");
const headerNodes = elements(homeRoot).filter(
  (n) => n.tagName !== "main" && n.tagName !== "footer",
);
const headerContext = { header: true, linkIndex: { value: 0 } };
const headerMarkup = headerNodes.map((n) => jsx(n, headerContext)).join("");
write(
  "Components/layout/Header.tsx",
  baseImports.replace("../Forms/RequestForm'", "../Forms/RequestForm'") +
    `\nconst headerClasses:Record<string,string[]>=${j(classMap)};\nexport function Header(){const {pathname}=useLocation();const [menuOpen,setMenuOpen]=useState(false);const [coursesOpen,setCoursesOpen]=useState(false);useEffect(()=>{setMenuOpen(false);setCoursesOpen(false);},[pathname]);const pageKey=pathname.includes('/pocomatdevineers-course/')?'course-'+pathname.split('/').pop():pathname.replace('/pocomatdevineers-','')||'home';return <>${headerMarkup}</>;}\n`,
);
const footer = elements(homeRoot).find((n) => n.tagName === "footer");
write(
  "Components/layout/Footer.tsx",
  baseImports + `export function Footer(){return ${jsx(footer)};}\n`,
);

const names = {
  home: "HomePage",
  about: "AboutPage",
  courses: "CoursesPage",
  services: "ServicesPage",
  team: "TeamPage",
  portfolio: "PortfolioPage",
  news: "NewsPage",
  contact: "ContactPage",
  enroll: "EnrollmentPage",
  quote: "QuotePage",
};
for (const [key, name] of Object.entries(names)) {
  let contents = (main(key).childNodes || [])
    .map((n) => jsx(n, { page: key }))
    .join("");
  let imports =
    baseImports + `import { SubmitButton } from '../Forms/RequestForm';\n`;
  let setup = `const navigate=useNavigate();const [params]=useSearchParams();const selectedCourse=params.get('course')||'';`;
  if (key === "home")
    imports += `import { FaqItem,FaqProvider } from '../Sections/FaqItem';\n`;
  if (key === "services") {
    const serviceImports = Object.values(serviceByTitle)
      .map(
        (id) =>
          `import Service_${id.replaceAll("-", "_")} from '../services/${id}';`,
      )
      .join("\n");
    imports += serviceImports + "\n";
    const branches = Object.values(serviceByTitle)
      .map(
        (id) =>
          `if(service===${j(id)})return <Service_${id.replaceAll("-", "_")} selectService={selectService}/>;`,
      )
      .join("\n");
    setup += `const [service,setService]=useState<string|null>(params.get('service'));const selectService=(id:string|null)=>{setService(id);window.scrollTo({top:0,behavior:'instant'});};${branches}`;
  }
  if (key === "portfolio") {
    setup += `const [category,setCategory]=useState('Websites');`;
    const emptyMain = main("portfolio-empty");
    const empty = all(emptyMain).find(
      (n) =>
        n.tagName === "div" &&
        text(n).trim() === "No projects found in this category yet.",
    );
    imports += `function PortfolioEmpty(){return ${jsx(empty || { tagName: "p", attrs: [], childNodes: [{ nodeName: "#text", value: "No projects found in this category yet." }] })};}\n`;
  }
  write(
    `Components/pages/${name}.tsx`,
    imports +
      `export default function ${name}(){${setup}return ${key === "home" ? "<FaqProvider>" : "<>"}${contents}${key === "home" ? "</FaqProvider>" : "</>"};}\n`,
  );
}
for (const [key, data] of Object.entries(captures)) {
  if (key.startsWith("course-")) {
    const slug = key.slice(7);
    const content = (main(key).childNodes || [])
      .map((n) => jsx(n, { page: key }))
      .join("");
    const imports = baseImports.replaceAll("../reference/", "./");
    write(
      `Components/courses/${slug}.tsx`,
      baseImports.replaceAll("../reference/", "../") +
        `export default function Course(){const navigate=useNavigate();return <>${content}</>;}\n`,
    );
  }
  if (key.startsWith("service-")) {
    const id = key.slice(8);
    const content = (main(key).childNodes || [])
      .map((n) => jsx(n, { page: key }))
      .join("");
    write(
      `Components/services/${id}.tsx`,
      baseImports.replaceAll("../reference/", "../") +
        `export default function Service({selectService}:{selectService:(id:string|null)=>void}){const navigate=useNavigate();return <>${content}</>;}\n`,
    );
  }
}

// Generate separate editable pages and section layouts from the captured DOM.
const fullEntries = Object.entries(captures).filter(
  ([key]) =>
    key.startsWith("full-") &&
    !key.includes("consultation-open") &&
    !key.includes("appointment-open"),
);
const fullRoutes = [];
for (const section of ["academy", "study"]) {
  const homeName =
    section === "academy" ? "full-academy-home" : "full-abroad-home";
  const prefix = section === "academy" ? "computeracademy" : "abroadstudy";
  const homeTree = tree(homeName),
    nodes = elements(homeTree).filter(
      (n) => !["main", "footer"].includes(n.tagName),
    );
  const sectionEntries = fullEntries.filter(([, d]) =>
    new URL(d.url).pathname.startsWith("/" + prefix),
  );
  const headerClasses = {};
  const rootClasses = {};
  for (const [key, data] of sectionEntries) {
    const node = tree(key),
      headers = elements(node).filter(
        (n) => !["main", "footer"].includes(n.tagName),
      );
    headerClasses[new URL(data.url).pathname.toLowerCase()] = headers
      .flatMap(function withoutSvg(n) {
        return n.tagName === "svg"
          ? []
          : [n, ...(n.childNodes || []).flatMap(withoutSvg)];
      })
      .filter((n) => attrs(n).class !== undefined)
      .map((n) => attrs(n).class);
    rootClasses[new URL(data.url).pathname.toLowerCase()] =
      attrs(node).class || "";
  }
  const ctx = {
    newHeader: true,
    full: true,
    section,
    classIndex: { value: 0 },
    groupIndex: { value: 0 },
  };
  const markup = nodes.map((n) => jsx(n, ctx)).join("");
  const foot = jsx(
    elements(homeTree).find((n) => n.tagName === "footer"),
    { full: true, section },
  );
  write(
    `Components/layout/${section}Layout.tsx`,
    baseImports +
      `import { Outlet } from 'react-router-dom';
 import { StudyProvider } from '../Sections/StudyContext';
 const headerClasses:Record<string,string[]>=${j(headerClasses)};
 const rootClasses:Record<string,string>=${j(rootClasses)};
 export function SectionHeader(){const {pathname}=useLocation();const [menuOpen,setMenuOpen]=useState(false);const [dropdown,setDropdown]=useState<number|null>(null);useEffect(()=>{setMenuOpen(false);setDropdown(null);},[pathname]);return <>${markup}</>;}
 export default function SectionLayout(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[pathname]);return <StudyProvider><div className={rootClasses[pathname.toLowerCase()]||${j(attrs(homeTree).class)}}><SectionHeader/><main className="flex-grow"><Outlet/></main>${foot}</div></StudyProvider>;}`,
  );
}
for (const [key, data] of fullEntries) {
  const url = new URL(data.url),
    route = url.pathname.toLowerCase();
  if (fullRoutes.some((x) => x.path === route)) continue;
  const section = route.startsWith("/computeracademy") ? "academy" : "study";
  const name = key.replace("full-", ""),
    view = "Full_" + name.replaceAll("-", "_");
  const ctx = { full: true, page: name, section };
  if (name.endsWith("-enroll"))
    ctx.kindOverride =
      section === "academy" ? "academy-enrollment" : "study-eligibility";
  if (name.endsWith("-contact"))
    ctx.kindOverride =
      section === "academy" ? "academy-contact" : "study-contact";
  if (name.endsWith("-verification")) ctx.kindOverride = "verification";
  const fragment = route === "/" ? parseFragment(data.html) : main(key);
  const contents = (fragment.childNodes || []).map((n) => jsx(n, ctx)).join("");
  const imports =
    baseImports +
    `import {SubmitButton} from '../Forms/RequestForm';
 import {FaqItem,FaqProvider} from '../Sections/FaqItem';
 import {Disclosure,DisclosureProvider} from '../Sections/Disclosure';
 import {useStudy} from '../Sections/StudyContext';
`;
  write(
    `Components/full/${name}.tsx`,
    imports +
      `export default function ${view}(){const navigate=useNavigate();const [params]=useSearchParams();const selectedCourse=params.get('course')||'';const {openModal}=useStudy();return <FaqProvider><DisclosureProvider>${contents}</DisclosureProvider></FaqProvider>;}`,
  );
  fullRoutes.push({
    path: route,
    file: name,
    view,
    section: route === "/" ? "group" : section,
  });
}
const modalTree = tree("full-abroad-consultation-open");
const modalNode = all(modalTree).find(
  (n) => n.tagName === "div" && attrs(n).class?.startsWith("fixed inset-0"),
);
const modalMarkup = jsx(modalNode, {
  full: true,
  section: "study",
  modal: true,
  kindOverride: "consultation",
});
write(
  "Components/Sections/ConsultationModal.tsx",
  baseImports +
    `import {SubmitButton} from '../Forms/RequestForm';
 export function ConsultationModal({modalTitle,closeModal}:{modalTitle:string;closeModal:()=>void}){useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==='Escape')closeModal();};document.addEventListener('keydown',listener);const old=document.body.style.overflow;document.body.style.overflow='hidden';return ()=>{document.removeEventListener('keydown',listener);document.body.style.overflow=old;};},[closeModal]);return ${modalMarkup};}`,
);
fs.writeFileSync(
  path.join(root, "reference-captures/full-routes.json"),
  j(fullRoutes),
);
write(
  "FullRoutes.tsx",
  `import {lazy} from 'react';
${fullRoutes.map((r) => `const ${r.view}=lazy(()=>import('./Components/full/${r.file}'));`).join("\n")}
 export const fullRoutes=[${fullRoutes.map((r) => `{path:${j(r.path)},section:${j(r.section)},element:<${r.view}/>} `).join(",")}];`,
);

const seoPages = fullRoutes.map((r) => {
  const node = r.path === "/" ? null : main("full-" + r.file);
  const heading =
    node && all(node).find((n) => ["h1", "h2"].includes(n.tagName));
  return {
    path: r.path,
    title:
      r.path === "/"
        ? "POCOMAT | Computer Academy, Abroad Study & Devineers"
        : (heading
            ? text(heading).trim()
            : r.path.includes("downloads")
              ? "Document Resource Downloads"
              : "POCOMAT") + " | POCOMAT",
  };
});
for (const key of [
  ...Object.keys(names),
  ...Object.keys(captures).filter((k) => k.startsWith("course-")),
]) {
  const node = main(key),
    heading = all(node).find((n) => ["h1", "h2"].includes(n.tagName));
  seoPages.push({
    path: key.startsWith("course-")
      ? "/pocomatdevineers-course/" + key.slice(7)
      : "/pocomatdevineers-" + key,
    title:
      (heading ? text(heading).trim() : "Pocomat Devineers") + " | POCOMAT",
  });
}
// Pages that are new in this rebuild (not captured from the original site).
seoPages.push({ path: "/application-status", title: "Check Your Application | POCOMAT" });
write("seo/routes.json", j(seoPages));
const iconMarkup = [...icons]
  .map(([key, n]) => `${j(key)}:()=>(${jsx(n, { icon: true })})`)
  .join(",\n");
write(
  "Components/Common/Icon.tsx",
  `const icons={${iconMarkup}};\nexport function ReferenceIcon({name}:{name:keyof typeof icons}){const Icon=icons[name];return <Icon/>;}\n`,
);
const css = captures.home.styles.find((s) => s.href?.includes("/assets/")).css;
write(
  "styles/reference.css",
  css +
    `
a[data-group-card]{--brand:22,163,74}a[data-group-card]:nth-child(2){--brand:5,150,105}a[data-group-card]:nth-child(3){--brand:21,128,61}
a[data-group-card]:hover{background:rgba(255,255,255,.95)!important;border:2px solid rgba(var(--brand),.25)!important;box-shadow:0 24px 48px -12px rgba(var(--brand),.19)!important;transform:translateY(-10px) scale(1.02)!important}
a[data-group-card]:hover>div:first-child{background:linear-gradient(135deg,rgb(240,253,244),rgb(220,252,231))!important;border-color:rgba(var(--brand),.19)!important}
a[data-group-card]:hover img{filter:brightness(1.05)!important}a[data-group-card]:hover h2{color:rgb(15,23,42)!important}a[data-group-card]:hover>div:last-child{background:rgb(var(--brand))!important}
`,
);
fs.writeFileSync(
  path.join(root, "reference-captures/assets.json"),
  j([...assets].map(([url, local]) => ({ url, local }))) + "\n",
);
console.log(
  JSON.stringify({
    pages: Object.keys(names).length + 6,
    icons: icons.size,
    assets: assets.size,
    stylesheet: css.length,
  }),
);
