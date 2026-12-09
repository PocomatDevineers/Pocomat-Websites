import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import routes from "../seo/routes.json";
import "./content.css";
export interface ContentItem {
  id: string;
  title: string;
  description?: string;
  image?: string;
  url?: string;
  category?: string;
  date?: string;
  status: string;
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
  collections: Record<string, { managed: boolean; items: ContentItem[] }>;
}
const empty: PublicContent = { revision: 0, pages: {}, collections: {} };
const ContentContext = createContext(empty);
export const usePublicContent = () => useContext(ContentContext);
export function ContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(empty),
    { pathname, search } = useLocation(),
    navigate = useNavigate();
  const originals = useRef(new Map<Element, Map<string, string | null>>());
  useEffect(() => {
    let cancelled = false;
    const load = () => {
      if (pathname.startsWith("/admin")) return;
      fetch("/api/content", { credentials: "same-origin" })
        .then((r) => (r.ok ? r.json() : null))
        .then((value) => {
          if (!cancelled && value?.pages && value?.collections) setData(value);
        })
        .catch(() => {});
    };
    load();
    const focus = () => {
      if (!document.hidden) load();
    };
    window.addEventListener("focus", load);
    window.addEventListener("pocomat-content-updated", load);
    document.addEventListener("visibilitychange", focus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", load);
      window.removeEventListener("pocomat-content-updated", load);
      document.removeEventListener("visibilitychange", focus);
    };
  }, [pathname]);
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const routeKey =
        pathname.toLowerCase() +
        (new URLSearchParams(search).get("service")
          ? "?service=" + new URLSearchParams(search).get("service")
          : ""),
      page = data.pages[routeKey] || data.pages[pathname.toLowerCase()];
    document.title =
      page?.title ||
      routes.find((r) => r.path === pathname.toLowerCase())?.title ||
      document.title;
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
        if (!el || el.closest(".pc-managed")) continue;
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
  const collection = usePublicContent().collections[section + ":" + kind],
    [category, setCategory] = useState("All"),
    [expanded, setExpanded] = useState<string | null>(null);
  if (!collection?.managed) return <>{fallback}</>;
  const headings: Record<string, string> = {
    news: "News & Notices",
    downloads: "Software Downloads",
    team: "Meet Our Team",
    portfolio: "Our Portfolio",
    testimonials: "Success Stories",
  };
  const categories = [
    "All",
    ...new Set(
      collection.items.map((i) => i.category).filter((v): v is string => !!v),
    ),
  ];
  const items = collection.items.filter(
    (i) => category === "All" || i.category === category,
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
        {categories.length > 1 && (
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
        <div className="pc-content-grid">
          {items.map((item) => (
            <article key={item.id}>
              {item.image && <img src={item.image} alt={item.title} />}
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
                {item.description && (
                  <p className={expanded === item.id ? "" : "pc-content-clamp"}>
                    {item.description}
                  </p>
                )}
                {kind === "news" && item.description && (
                  <button
                    onClick={() =>
                      setExpanded(expanded === item.id ? null : item.id)
                    }
                  >
                    {expanded === item.id ? "Show less" : "Read notice"} →
                  </button>
                )}
                {item.url && (
                  <a
                    href={item.url}
                    {...(kind === "downloads"
                      ? { download: true }
                      : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {kind === "downloads" ? "Download file" : "View project"} ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        {!items.length && (
          <p className="pc-content-empty">
            {kind === "downloads"
              ? "No downloads available yet."
              : "No published entries yet. Check back soon."}
          </p>
        )}
      </div>
    </section>
  );
}
