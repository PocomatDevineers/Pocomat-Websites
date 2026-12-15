"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "@/lib/router";
import routes from "../seo/routes.json";
import { API_BASE } from "../lib/apiClient/base";
import "./content.css";
// One card in a managed list (news, team, courses...), whatever the source model.
export interface ContentItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  url?: string;
  urlLabel?: string;
  category?: string;
  date?: string;
  facts?: string[];
  list?: string[];
}
export interface PublicContent {
  revision: number;
  pages: Record<
    string,
    {
      title?: string;
      fields: Record<string, string>;
      targets: Record<string, { selector: string; attribute: string }>;
    }
  >;
}
const empty: PublicContent = { revision: 0, pages: {} };
const ContentContext = createContext(empty);
export const usePublicContent = () => useContext(ContentContext);
export function ContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(empty),
    { pathname, search } = useLocation(),
    navigate = useNavigate();
  const originals = useRef(new Map<Element, Map<string, string | null>>());
  const lastLoadedAt = useRef(0);
  const isAdmin = pathname.startsWith("/admin");
  useEffect(() => {
    if (isAdmin) return;
    let cancelled = false;
    const load = (force = false) => {
      const now = Date.now();
      if (!force && now - lastLoadedAt.current < 30_000) return;
      lastLoadedAt.current = now;
      fetch(API_BASE + "/content", { credentials: "omit" })
        .then((r) => (r.ok ? r.json() : null))
        .then((value) => {
          if (!cancelled && value?.pages) setData(value);
        })
        .catch(() => {});
    };
    load(true);
    const onFocus = () => {
      if (!document.hidden) load(false);
    };
    const onUpdated = () => load(true);
    window.addEventListener("focus", onFocus);
    window.addEventListener("pocomat-content-updated", onUpdated);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pocomat-content-updated", onUpdated);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [isAdmin]);
  useEffect(() => {
    if (isAdmin) return;
    const serviceParam = new URLSearchParams(search).get("service");
    const routeKey =
      pathname.toLowerCase() + (serviceParam ? "?service=" + serviceParam : "");
    const initialPage = data.pages[routeKey] || data.pages[pathname.toLowerCase()];
    if (initialPage?.title) {
      document.title = initialPage.title;
    }
    // Skip attaching a subtree MutationObserver when no CMS overrides exist at all.
    if (Object.keys(data.pages).length === 0) return;
    const root = document.getElementById("root");
    if (!root) return;
    let frame = 0;
    const apply = () => {
      const main = root.querySelector("main");
      if (!main) return;
      const activeKey =
        main.querySelector("[data-cms-page]")?.getAttribute("data-cms-page") ||
        routeKey;
      const page = data.pages[activeKey] || data.pages[pathname.toLowerCase()];
      document.title =
        page?.title ||
        routes.find((r) => r.path === pathname.toLowerCase())?.title ||
        document.title;
      if (!page) return;
      for (const [id, value] of Object.entries(page.fields)) {
        const target = page.targets?.[id];
        if (!target) continue;
        const el = main.querySelector(target.selector);
        if (!el || el.closest(".pc-managed, [data-managed]")) continue;
        const attr = target.attribute;
        let memory = originals.current.get(el);
        if (!memory) {
          memory = new Map();
          originals.current.set(el, memory);
        }
        if (!memory.has(attr))
          memory.set(
            attr,
            attr === "text"
              ? el.textContent
              : attr.startsWith("textNode:")
                ? [...el.childNodes].filter((n) => n.nodeType === 3)[
                    Number(attr.split(":")[1])
                  ]?.nodeValue || ""
                : attr === "backgroundImage"
                  ? (el as HTMLElement).style.backgroundImage
                  : el.getAttribute(attr),
          );
        if (attr.startsWith("textNode:")) {
          const node = [...el.childNodes].filter((n) => n.nodeType === 3)[
            Number(attr.split(":")[1])
          ];
          if (node && node.nodeValue !== value) node.nodeValue = value;
        } else if (attr === "backgroundImage") {
          const next = `url("${value}")`;
          if ((el as HTMLElement).style.backgroundImage !== next)
            (el as HTMLElement).style.backgroundImage = next;
        } else if (attr === "text") {
          if (
            el.children.length === 0 &&
            el.firstChild?.nodeType === 3 &&
            el.firstChild.nodeValue !== value
          )
            el.firstChild.nodeValue = value;
        } else if (el.getAttribute(attr) !== value) {
          el.setAttribute(attr, value);
          if (attr === "href") el.setAttribute("data-cms-href", value);
        }
      }
    };
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    apply();
    const click = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        "a[data-cms-href]",
      );
      if (
        !link ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      )
        return;
      const href = link.dataset.cmsHref!;
      event.preventDefault();
      event.stopPropagation();
      if (link.target === "_blank")
        window.open(href, "_blank", "noopener,noreferrer");
      else if (href.startsWith("/")) navigate(href);
      else window.location.assign(href);
    };
    root.addEventListener("click", click, true);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.removeEventListener("click", click, true);
      for (const [el, attrs] of originals.current)
        for (const [attr, value] of attrs) {
          if (attr.startsWith("textNode:")) {
            const node = [...el.childNodes].filter((n) => n.nodeType === 3)[
              Number(attr.split(":")[1])
            ];
            if (node) node.nodeValue = value || "";
          } else if (attr === "backgroundImage") {
            (el as HTMLElement).style.backgroundImage = value || "";
          } else if (attr === "text") {
            if (el.children.length === 0 && el.firstChild?.nodeType === 3)
              el.firstChild.nodeValue = value || "";
          } else {
            if (value === null) el.removeAttribute(attr);
            else el.setAttribute(attr, value);
            if (attr === "href") el.removeAttribute("data-cms-href");
          }
        }
      originals.current.clear();
    };
  }, [data, pathname, search, navigate]);
  return (
    <ContentContext.Provider value={data}>{children}</ContentContext.Provider>
  );
}
// Which API endpoint holds each managed list (the old API's endpoints).
export const COLLECTION_ENDPOINTS: Record<string, string> = {
  "academy:news": "/ca-news",
  "academy:downloads": "/ca-downloads",
  "academy:testimonials": "/ca-testimonials",
  "academy:courses": "/ca-courses",
  "study:news": "/abroad-news",
  "study:downloads": "/abroad-downloads",
  "study:testimonials": "/abroad-testimonials",
  "devineers:news": "/wd-news",
  "devineers:downloads": "/wd-downloads",
  "devineers:testimonials": "/wd-testimonials",
  "devineers:team": "/wd-team",
  "devineers:portfolio": "/wd-portfolio",
  "devineers:services": "/wd-services",
  "devineers:courses": "/wd-courses",
};

type Doc = Record<string, any>;
const day = (value?: string) => (value ? String(value).slice(0, 10) : undefined);
// Turns each model's fields into one card shape.
export function toItem(kind: string, d: Doc): ContentItem {
  const id = String(d._id);
  switch (kind) {
    case "news":
      return { id, title: d.title, description: [d.description, d.content].filter(Boolean).join("\n\n"), image: d.image, category: d.tag, date: day(d.date) };
    case "downloads":
      return { id, title: d.name, description: d.description, image: d.image, url: d.link, urlLabel: "Download file" };
    case "team":
      return {
        id,
        title: d.name,
        subtitle: d.role,
        description: d.specialization,
        image: d.image,
        url: d.linkedin || d.instagram || undefined,
        urlLabel: d.linkedin ? "LinkedIn" : "Instagram",
      };
    case "portfolio":
      return {
        id,
        title: d.title,
        subtitle: d.client,
        description: d.description,
        image: d.image,
        category: d.category,
        url: d.liveUrl || undefined,
        urlLabel: "View project",
        facts: d.tech?.length ? [d.tech.join(" · ")] : undefined,
      };
    case "testimonials":
      return {
        id,
        title: d.name,
        subtitle: d.title,
        description: d.text,
        image: d.image,
        facts: d.rating ? ["★".repeat(Math.min(5, Math.max(1, Math.round(d.rating))))] : undefined,
      };
    case "courses":
      return {
        id,
        title: d.title,
        description: d.overview,
        image: d.image,
        category: d.category,
        facts: [d.duration && "Duration: " + d.duration, d.price && "Fee: " + d.price, d.certification && "Certificate: " + d.certification].filter(Boolean),
        list: [...(d.highlights || []), ...(d.curriculum || []).map((c: Doc) => [c.step, c.title].filter(Boolean).join(". "))],
      };
    default:
      return { id, title: d.title || d.name, description: d.description };
  }
}

// The words a course search looks through: title, category, description, facts and topics.
export const searchText = (item: ContentItem) =>
  [item.title, item.category, item.description, ...(item.facts || []), ...(item.list || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

// Browsers ignore the "download" attribute for files on another website (such as
// Cloudinary) and open the file in the same tab instead, so the visitor leaves
// our site. Those files open in a new tab; files on our own site still download.
export const isExternal = (url: string) => /^(https?:)?\/\//i.test(url);

// Remembers each list for the page visit, so moving between pages does not reload it.
const cache = new Map<string, Doc[]>();

// Loads a managed list (published items) from the API. null = not loaded (yet).
export function useCollection(section: string, kind: string) {
  const endpoint = COLLECTION_ENDPOINTS[section + ":" + kind];
  const [docs, setDocs] = useState<Doc[] | null>(() => cache.get(endpoint) ?? null);
  useEffect(() => {
    if (!endpoint) return;
    let cancelled = false;
    const load = () =>
      fetch(API_BASE + endpoint, { credentials: "omit" })
        .then((r) => (r.ok ? r.json() : null))
        .then((list) => {
          if (cancelled || !Array.isArray(list)) return;
          cache.set(endpoint, list);
          setDocs(list);
        })
        .catch(() => {});
    load();
    window.addEventListener("pocomat-content-updated", load);
    return () => {
      cancelled = true;
      window.removeEventListener("pocomat-content-updated", load);
    };
  }, [endpoint]);
  return docs;
}

export function ManagedCollection({
  section,
  kind,
  fallback,
  inline = false,
}: {
  section: string;
  kind: string;
  fallback: ReactNode;
  inline?: boolean;
}) {
  const docs = useCollection(section, kind);
  const items = docs?.map((d) => toItem(kind, d)) ?? null;
  const [category, setCategory] = useState("All"),
    [expanded, setExpanded] = useState<string | null>(null),
    [query, setQuery] = useState("");
  // Until something is published, the original designed section stays on the page.
  if (!items?.length) return <>{fallback}</>;
  const headings: Record<string, string> = {
    news: "News & Notices",
    downloads: "Software Downloads",
    team: "Meet Our Team",
    portfolio: "Our Portfolio",
    testimonials: "Success Stories",
    courses: "Our Courses",
    services: "Our Services",
  };
  const categories = [
    "All",
    ...new Set(items.map((i) => i.category).filter((v): v is string => !!v)),
  ];
  // Course search: every word typed must appear somewhere in the course card.
  const searchable = kind === "courses";
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      words.every((w) => searchText(i).includes(w)),
  );
  return (
    <section className={"pc-managed" + (inline ? " pc-inline" : "")}>
      <div className="pc-content-container">
        <div className="pc-content-eyebrow">
          POCOMAT ·{" "}
          {section === "study"
            ? "Abroad Study"
            : section === "academy"
              ? "Computer Academy"
              : "Devineers"}
        </div>
        <h1>{headings[kind]}</h1>
        {searchable && (
          <div className="pc-content-search">
            <input
              type="search"
              placeholder="Search courses, e.g. design, accounting, 3 months"
              aria-label="Search courses"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span role="status">
              {shown.length} of {items.length} courses
            </span>
          </div>
        )}
        {categories.length > 2 && (
          <div className="pc-content-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={category === c ? "selected" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}
        {!shown.length && (
          <p className="pc-content-empty">
            No courses match your search.{" "}
            <button
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Show all courses
            </button>
          </p>
        )}
        <div className="pc-content-grid">
          {shown.map((item) => {
            const long = (item.description?.length || 0) > 220 || !!item.list?.length;
            return (
              <article key={item.id}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="pc-content-body">
                  {item.category && (
                    <span className="pc-content-category">{item.category}</span>
                  )}
                  {item.date && (
                    <time dateTime={item.date}>
                      {new Date(item.date + "T12:00:00").toLocaleDateString(
                        "en-US",
                        { month: "long", day: "numeric", year: "numeric" },
                      )}
                    </time>
                  )}
                  <h2>{item.title}</h2>
                  {item.subtitle && <strong className="pc-content-subtitle">{item.subtitle}</strong>}
                  {item.facts?.map((f) => (
                    <small className="pc-content-fact" key={f}>
                      {f}
                    </small>
                  ))}
                  {item.description && (
                    <p className={expanded === item.id ? "" : "pc-content-clamp"}>
                      {item.description}
                    </p>
                  )}
                  {expanded === item.id && !!item.list?.length && (
                    <ul className="pc-content-list">
                      {item.list.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  )}
                  {long && (
                    <button
                      onClick={() =>
                        setExpanded(expanded === item.id ? null : item.id)
                      }
                    >
                      {expanded === item.id
                        ? "Show less"
                        : kind === "news"
                          ? "Read notice"
                          : "Read more"}{" "}
                      →
                    </button>
                  )}
                  {item.url && (
                    <a
                      href={item.url}
                      {...(kind === "downloads" && !isExternal(item.url)
                        ? { download: true }
                        : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {item.urlLabel || "Open"} ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
