import {
  useEffect,
  useLayoutEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Inbox,
  Files,
  Newspaper,
  Download,
  Users,
  PanelsTopLeft,
  MessageSquare,
  GraduationCap,
  Image,
  History,
  LogOut,
  ExternalLink,
  RefreshCw,
  Menu,
  X,
  Plus,
  Save,
  Search,
  Sun,
  Moon,
} from "lucide-react";
import AdminLogin, { sectionInfo, type AdminSection } from "./AdminLogin";
import {
  publicPath,
  adminApi,
  message,
  downloadFile,
  type Session,
  type AdminState,
  type Page,
  type Entry,
  type Certificate,
  type RequestEntry,
} from "./api";
import "./admin.css";
type Perform = (
  method: string,
  path: string,
  data?: unknown,
  versioned?: boolean,
) => Promise<boolean>;
type Upload = (file: File) => Promise<string>;
const tabs = [
  ["dashboard", "Overview", LayoutDashboard],
  ["requests", "Requests", Inbox],
  ["pages", "Page editor", Files],
  ["news", "News & notices", Newspaper],
  ["downloads", "Downloads", Download],
  ["team", "Team", Users],
  ["portfolio", "Portfolio", PanelsTopLeft],
  ["testimonials", "Testimonials", MessageSquare],
  ["certificates", "Certificates", GraduationCap],
  ["media", "Media library", Image],
  ["activity", "Activity", History],
] as const;
export default function AdminApp() {
  const { pathname } = useLocation(),
    navigate = useNavigate();
  const code = /^\/admin-(ca|as|pd)/.exec(pathname)?.[1] || "ca";
  const section: AdminSection =
      code === "ca" ? "academy" : code === "as" ? "study" : "devineers",
    info = sectionInfo[section],
    tab = pathname.split("/")[2] || "dashboard";
  const [session, setSession] = useState<Session | null>(null),
    [loading, setLoading] = useState(true),
    [data, setData] = useState<AdminState | null>(null),
    [catalogue, setCatalogue] = useState<Page[]>([]),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false),
    [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("pocomat-admin-theme") !== "light",
  );
  useEffect(() => {
    const wasDark = document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("pocomat-admin-theme", dark ? "dark" : "light");
    return () => {
      document.documentElement.classList.toggle("dark", wasDark);
    };
  }, [dark]);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setData(null);
    setSession(null);
    setCatalogue([]);
    adminApi
      .get("/session", { params: { section } })
      .then((r) => {
        if (!cancelled) setSession(r.data);
      })
      .catch((e) => {
        if (!cancelled) setError(message(e));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [section]);
  useEffect(() => {
    setMenu(false);
  }, [pathname]);
  async function refresh() {
    const [state, fields] = await Promise.all([
      adminApi.get("/state"),
      adminApi.get("/catalogue"),
    ]);
    setData(state.data);
    setCatalogue((previous) =>
      JSON.stringify(previous) === JSON.stringify(fields.data)
        ? previous
        : fields.data,
    );
  }
  useEffect(() => {
    if (session?.authenticated) {
      adminApi.defaults.headers.common["x-csrf-token"] = session.csrf;
      refresh().catch((e) => setError(message(e)));
    } else delete adminApi.defaults.headers.common["x-csrf-token"];
  }, [session]);
  const perform: Perform = async (method, path, body, versioned = true) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await adminApi.request({
        method,
        url: path,
        data: body,
        headers: versioned ? { "If-Match": String(data?.revision) } : undefined,
      });
      await refresh();
      window.dispatchEvent(new Event("pocomat-content-updated"));
      setNotice("Changes saved.");
      return true;
    } catch (e) {
      setError(message(e));
      return false;
    } finally {
      setBusy(false);
    }
  };
  const upload: Upload = async (file) => {
    setBusy(true);
    try {
      if (file.size > 8 * 1024 * 1024)
        throw new Error("Choose a file smaller than 8 MB.");
      const response = await adminApi.post("/media", file, {
        headers: {
          "Content-Type": file.type,
          "x-file-name": encodeURIComponent(file.name),
        },
      });
      await refresh();
      return response.data.url;
    } finally {
      setBusy(false);
    }
  };
  async function logout() {
    setBusy(true);
    try {
      await adminApi.post("/logout");
      setSession({ authenticated: false, configured: true });
      setData(null);
      navigate(info.base + "/login");
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  if (loading) return <div className="pc-admin-loading">Loading admin…</div>;
  if (!session?.authenticated) {
    if (tab !== "login") return <Navigate to={info.base + "/login"} replace />;
    return (
      <AdminLogin
        key={section}
        section={section}
        dark={dark}
        toggleTheme={() => setDark(!dark)}
        onSignedIn={(s) => {
          setSession(s);
          navigate(info.base + "/dashboard", { replace: true });
        }}
      />
    );
  }
  if (tab === "login")
    return <Navigate to={info.base + "/dashboard"} replace />;
  const visibleTabs = tabs.filter(
    ([id]) =>
      !(
        (id === "downloads" && section === "devineers") ||
        (["team", "portfolio"].includes(id) && section !== "devineers") ||
        (id === "certificates" && section !== "academy")
      ),
  );
  let content: ReactNode = <p>Loading your dashboard…</p>;
  if (data) {
    if (tab === "dashboard")
      content = <Overview data={data} base={info.base} section={section} />;
    else if (tab === "requests")
      content = <Requests data={data} perform={perform} />;
    else if (tab === "pages")
      content = (
        <Pages
          key={section}
          data={data}
          catalogue={catalogue}
          perform={perform}
          upload={upload}
        />
      );
    else if (tab === "certificates" && section === "academy")
      content = <Certificates data={data} perform={perform} />;
    else if (tab === "media") content = <Media data={data} upload={upload} />;
    else if (tab === "activity")
      content = (
        <div className="pc-card">
          <h2>Recent activity</h2>
          {data.audit.length ? (
            data.audit.map((a, i) => (
              <div className="pc-audit" key={i}>
                <div>
                  <strong>{a.action}</strong>
                  <small>{a.email}</small>
                </div>
                <time>{new Date(a.at).toLocaleString()}</time>
              </div>
            ))
          ) : (
            <Empty>No changes recorded yet.</Empty>
          )}
        </div>
      );
    else if (
      ["news", "downloads", "team", "portfolio", "testimonials"].includes(
        tab,
      ) &&
      visibleTabs.some((t) => t[0] === tab)
    )
      content = (
        <Entries
          key={section + tab}
          section={section}
          kind={tab}
          data={data}
          perform={perform}
          upload={upload}
        />
      );
    else content = <Empty>This page is not available in this section.</Empty>;
  }
  return (
    <div className="pc-admin" data-dark={dark}>
      <aside className={"pc-sidebar" + (menu ? " is-open" : "")}>
        <Link to={info.base + "/dashboard"} className="pc-brand">
          <img src={info.logo} alt="Pocomat" />
          <span>
            POCOMAT<small>{info.name}</small>
          </span>
        </Link>
        <div className="pc-nav-label">WORKSPACE</div>
        <nav aria-label="Admin navigation">
          {visibleTabs.map(([id, label, Icon]) => (
            <Link
              key={id}
              to={info.base + "/" + id}
              className={tab === id ? "active" : ""}
            >
              <Icon size={18} />
              {label}
              {id === "requests" && (
                <em>
                  {data?.requests.filter((r) => (r.status || "new") === "new")
                    .length || 0}
                </em>
              )}
            </Link>
          ))}
        </nav>
        <div className="pc-sidebar-bottom">
          <a
            href={publicPath(info.home)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={17} />
            View website
          </a>
          <button onClick={logout} disabled={busy}>
            <LogOut size={17} />
            Sign out
          </button>
          <small>{session.email}</small>
        </div>
      </aside>
      {menu && (
        <button
          className="pc-menu-shade"
          aria-label="Close menu"
          onClick={() => setMenu(false)}
        />
      )}
      <div className="pc-workspace">
        <header className="pc-admin-header">
          <div className="pc-header-left">
            <button
              className="pc-mobile-menu"
              onClick={() => setMenu(!menu)}
              aria-label="Toggle admin menu"
            >
              {menu ? <X /> : <Menu />}
            </button>
            <div>
              <span className="pc-breadcrumb">POCOMAT / {info.name}</span>
              <h1>{visibleTabs.find((t) => t[0] === tab)?.[1] || "Admin"}</h1>
            </div>
          </div>
          <div className="pc-header-actions">
            <button onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => {
                setError("");
                refresh().catch((e) => setError(message(e)));
              }}
              aria-label="Reload data"
            >
              <RefreshCw size={18} />
            </button>
            <span className="pc-avatar">
              {session.email?.[0].toUpperCase()}
            </span>
          </div>
        </header>
        <main className="pc-admin-main" aria-busy={busy}>
          {error && (
            <div role="alert" className="pc-notice pc-error">
              {error}
            </div>
          )}
          {notice && (
            <div role="status" className="pc-notice">
              {notice}
            </div>
          )}
          <fieldset disabled={busy} className="pc-admin-fieldset">
            {content}
          </fieldset>
        </main>
      </div>
    </div>
  );
}
function Empty({ children }: { children: ReactNode }) {
  return <div className="pc-empty">{children}</div>;
}
function Overview({
  data,
  base,
  section,
}: {
  data: AdminState;
  base: string;
  section: string;
}) {
  return (
    <>
      <div className="pc-welcome">
        <div>
          <span>YOUR WORKSPACE</span>
          <h2>Everything in one place.</h2>
          <p>Manage your content and keep up with new enquiries.</p>
        </div>
        <Link className="pc-primary" to={base + "/pages"}>
          Edit website <ExternalLink size={16} />
        </Link>
      </div>
      <div className="pc-stat-grid">
        {[
          [
            "New requests",
            data.requests.filter((r) => (r.status || "new") === "new").length,
            Inbox,
          ],
          ["Website pages", data.pagesCatalogue.length, Files],
          [
            "Published entries",
            Object.values(data.collections).reduce(
              (n, c) =>
                n + c.items.filter((i) => i.status === "published").length,
              0,
            ),
            Newspaper,
          ],
          [
            section === "academy" ? "Active certificates" : "Uploaded files",
            section === "academy"
              ? data.certificates.filter((c) => c.active).length
              : data.media.length,
            section === "academy" ? GraduationCap : Image,
          ],
        ].map(([label, value, Icon]) => {
          const I = Icon as typeof Inbox;
          return (
            <div className="pc-card pc-stat" key={String(label)}>
              <span>
                <I size={20} />
              </span>
              <strong>{String(value)}</strong>
              <p>{String(label)}</p>
            </div>
          );
        })}
      </div>
      <div className="pc-columns">
        <div className="pc-card">
          <div className="pc-card-title">
            <h2>Recent requests</h2>
            <Link to={base + "/requests"}>View all →</Link>
          </div>
          {data.requests.length ? (
            data.requests
              .slice(-5)
              .reverse()
              .map((r) => (
                <div className="pc-audit" key={r.id}>
                  <div>
                    <strong>{r.payload.fullName || r.kind}</strong>
                    <small>
                      {r.kind.replaceAll("-", " ")} ·{" "}
                      {r.payload.email || r.payload.phone}
                    </small>
                  </div>
                  <span className={"pc-badge " + r.status}>
                    {r.status || "new"}
                  </span>
                </div>
              ))
          ) : (
            <Empty>New enquiries and enrollments will appear here.</Empty>
          )}
        </div>
        <div className="pc-card">
          <h2>Quick actions</h2>
          <div className="pc-quick">
            <Link to={base + "/news"}>
              <Newspaper />
              Publish a notice →
            </Link>
            <Link to={base + "/media"}>
              <Image />
              Upload a file →
            </Link>
            <Link to={base + "/pages"}>
              <Files />
              Update a page →
            </Link>
          </div>
          <button
            className="pc-secondary"
            onClick={async () => {
              const result = await adminApi.get("/backup");
              downloadFile(
                JSON.stringify(result.data, null, 2),
                "pocomat-" + section + "-backup.json",
              );
            }}
          >
            Download section backup
          </button>
          <p className="pc-muted">
            Backups include content and requests. Keep a separate copy of
            uploaded files.
          </p>
        </div>
      </div>
    </>
  );
}
function Requests({ data, perform }: { data: AdminState; perform: Perform }) {
  const [query, setQuery] = useState(""),
    [status, setStatus] = useState("all"),
    [kind, setKind] = useState("all"),
    [selected, setSelected] = useState<RequestEntry | null>(null),
    [notes, setNotes] = useState(""),
    [nextStatus, setNextStatus] = useState("new");
  const rows = data.requests
    .filter(
      (r) =>
        (status === "all" || (r.status || "new") === status) &&
        (kind === "all" || r.kind === kind) &&
        JSON.stringify(r).toLowerCase().includes(query.toLowerCase()),
    )
    .slice()
    .reverse();
  const pick = (r: RequestEntry) => {
    setSelected(r);
    setNotes(r.notes || "");
    setNextStatus(r.status || "new");
  };
  function exportCsv() {
    const columns = [
      "id",
      "kind",
      "createdAt",
      "status",
      ...new Set(rows.flatMap((r) => Object.keys(r.payload))),
      "notes",
    ];
    const escape = (value: string) =>
      '"' +
      (/^[=+\-@\t\r]/.test(value) ? "'" + value : value).replaceAll('"', '""') +
      '"';
    downloadFile(
      "\uFEFF" +
        [
          columns,
          ...rows.map((r) =>
            columns.map((c) =>
              String(
                c in r
                  ? (r as unknown as Record<string, string>)[c]
                  : r.payload[c] || "",
              ),
            ),
          ),
        ]
          .map((row) => row.map(escape).join(","))
          .join("\r\n"),
      "pocomat-requests.csv",
      "text/csv",
    );
  }
  return (
    <>
      <div className="pc-toolbar">
        <label className="pc-search">
          <Search size={17} />
          <input
            aria-label="Search requests"
            placeholder="Search name, email or message…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All statuses</option>
          {["new", "in-progress", "resolved", "archived"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          aria-label="Filter request type"
          value={kind}
          onChange={(e) => setKind(e.target.value)}
        >
          <option value="all">All request types</option>
          {[...new Set(data.requests.map((r) => r.kind))].map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <button className="pc-secondary" onClick={exportCsv}>
          Export CSV
        </button>
      </div>
      <div className="pc-card pc-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name / contact</th>
              <th>Type</th>
              <th>Received</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>
                  <strong>{r.payload.fullName}</strong>
                  <small>{r.payload.email || r.payload.phone}</small>
                </td>
                <td>{r.kind}</td>
                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className={"pc-badge " + r.status}>
                    {r.status || "new"}
                  </span>
                </td>
                <td>
                  <button onClick={() => pick(r)}>View →</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <Empty>No requests match these filters.</Empty>}
      </div>
      {selected && (
        <div className="pc-dialog-shade">
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Request details"
            className="pc-dialog"
          >
            <div className="pc-card-title">
              <h2>Request details</h2>
              <button
                aria-label="Close request"
                onClick={() => setSelected(null)}
              >
                <X />
              </button>
            </div>
            <p className="pc-muted">{selected.id}</p>
            <dl className="pc-details">
              {Object.entries(selected.payload).map(([key, value]) => (
                <div key={key}>
                  <dt>{key.replace(/([A-Z])/g, " $1")}</dt>
                  <dd>{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (
                  await perform(
                    "PATCH",
                    "/requests/" + selected.id,
                    { status: nextStatus, notes },
                    false,
                  )
                )
                  setSelected(null);
              }}
            >
              <label>
                Status
                <select
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value)}
                >
                  {["new", "in-progress", "resolved", "archived"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Internal notes
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>
              <button className="pc-primary">Save request</button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
function MediaField({
  label,
  value,
  onChange,
  upload,
  files = false,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
  upload: Upload;
  files?: boolean;
}) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <div className="pc-media-field">
      <label>
        {label}
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            files ? "File URL or upload a file" : "Image URL or upload an image"
          }
        />
      </label>
      <label className="pc-upload-button">
        {busy ? "Uploading…" : "Upload " + (files ? "file" : "image")}
        <input
          type="file"
          aria-label={"Upload " + label}
          disabled={busy}
          accept={
            files
              ? "image/png,image/jpeg,image/webp,application/pdf"
              : "image/png,image/jpeg,image/webp"
          }
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setBusy(true);
            setError("");
            try {
              onChange(await upload(file));
            } catch (e) {
              setError(message(e));
            } finally {
              setBusy(false);
              e.target.value = "";
            }
          }}
        />
      </label>
      {value && !files && <img src={value} alt="Selected preview" />}
      {error && (
        <p role="alert" className="pc-form-error">
          {error}
        </p>
      )}
    </div>
  );
}
function Pages({
  data,
  catalogue,
  perform,
  upload,
}: {
  data: AdminState;
  catalogue: Page[];
  perform: Perform;
  upload: Upload;
}) {
  const [path, setPath] = useState(catalogue[0]?.path || ""),
    [search, setSearch] = useState(""),
    [fieldSearch, setFieldSearch] = useState(""),
    [values, setValues] = useState<Record<string, string>>({}),
    [title, setTitle] = useState("");
  const page = catalogue.find((p) => p.path === path),
    savedPage = JSON.stringify(data.pages[path] || {});
  useLayoutEffect(() => {
    if (!page) return;
    setValues(
      Object.fromEntries(
        page.fields.map((f) => [
          f.id,
          data.pages[path]?.fields[f.id] ?? f.value,
        ]),
      ),
    );
    setTitle(data.pages[path]?.title || page.title);
  }, [path, catalogue, savedPage]);
  if (!page) return <Empty>No pages are available.</Empty>;
  const fields = page.fields.filter((f) =>
    (f.label + " " + values[f.id])
      .toLowerCase()
      .includes(fieldSearch.toLowerCase()),
  );
  return (
    <div className="pc-page-editor">
      <aside className="pc-card pc-page-list">
        <label className="pc-search">
          <Search size={16} />
          <input
            placeholder="Find a page…"
            aria-label="Find a page"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        {catalogue
          .filter((p) =>
            (p.title + p.path).toLowerCase().includes(search.toLowerCase()),
          )
          .map((p) => (
            <button
              className={path === p.path ? "selected" : ""}
              key={p.path}
              onClick={() => setPath(p.path)}
            >
              <strong>{p.title.replace(" | POCOMAT", "")}</strong>
              <small>{p.path}</small>
            </button>
          ))}
      </aside>
      <form
        className="pc-card pc-page-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const changes = Object.fromEntries(
            page.fields
              .filter((f) => values[f.id] !== f.value)
              .map((f) => [f.id, values[f.id]]),
          );
          await perform("PUT", "/page", { path, title, fields: changes });
        }}
      >
        <div className="pc-card-title">
          <div>
            <h2>{page.title.replace(" | POCOMAT", "")}</h2>
            <small>{path}</small>
          </div>
          <a href={publicPath(path)} target="_blank" rel="noopener noreferrer">
            Preview ↗
          </a>
        </div>
        <p className="pc-muted">
          Edit text, image URLs and links while keeping the original layout.
          News and other managed lists have their own editors.
        </p>
        <label>
          Page title (SEO)
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
          />
        </label>
        <label className="pc-search">
          <Search size={16} />
          <input
            aria-label="Find a content field"
            placeholder="Find text, heading or image…"
            value={fieldSearch}
            onChange={(e) => setFieldSearch(e.target.value)}
          />
        </label>
        <div className="pc-field-list">
          {fields.map((f) => (
            <div key={f.id}>
              {["src", "backgroundImage"].includes(f.attribute) ? (
                <MediaField
                  label={f.label}
                  value={values[f.id] || ""}
                  onChange={(v) => setValues((old) => ({ ...old, [f.id]: v }))}
                  upload={upload}
                />
              ) : (
                <label>
                  {f.label}
                  {(values[f.id]?.length || 0) > 150 ? (
                    <textarea
                      rows={4}
                      value={values[f.id] || ""}
                      onChange={(e) =>
                        setValues({ ...values, [f.id]: e.target.value })
                      }
                    />
                  ) : (
                    <input
                      value={values[f.id] || ""}
                      onChange={(e) =>
                        setValues({ ...values, [f.id]: e.target.value })
                      }
                    />
                  )}
                </label>
              )}
            </div>
          ))}
        </div>
        <div className="pc-form-actions">
          <button className="pc-primary">
            <Save size={16} />
            Save page
          </button>
          <button
            className="pc-secondary"
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Restore this page to the original captured content?",
                )
              )
                perform("DELETE", "/page", { path });
            }}
          >
            Restore original
          </button>
        </div>
      </form>
    </div>
  );
}
function Entries({
  section,
  kind,
  data,
  perform,
  upload,
}: {
  section: string;
  kind: string;
  data: AdminState;
  perform: Perform;
  upload: Upload;
}) {
  const collection = data.collections[section + ":" + kind],
    blank: Entry = {
      id: "new",
      title: "",
      description: "",
      image: "",
      url: "",
      category: kind === "portfolio" ? "Websites" : "General",
      date: new Date().toLocaleDateString("en-CA"),
      status: "draft",
    };
  const [entry, setEntry] = useState<Entry>(blank),
    [archived, setArchived] = useState(false);
  const set = (key: string, value: string) =>
    setEntry((old) => ({ ...old, [key]: value }));
  return (
    <>
      <div className="pc-toolbar">
        <p className="pc-muted">
          {collection?.managed
            ? "Published entries are live on your website."
            : "Original captured content is live until you save your first entry."}
        </p>
        <button className="pc-primary" onClick={() => setEntry({ ...blank })}>
          <Plus size={16} />
          New entry
        </button>
      </div>
      <div className="pc-columns pc-editor-columns">
        <div className="pc-card">
          <div className="pc-card-title">
            <h2>Entries</h2>
            <label className="pc-check">
              <input
                type="checkbox"
                checked={archived}
                onChange={(e) => setArchived(e.target.checked)}
              />
              Archived
            </label>
          </div>
          {collection?.items
            .filter((i) => archived || i.status !== "archived")
            .map((item) => (
              <button
                className={
                  "pc-entry-row" + (entry.id === item.id ? " selected" : "")
                }
                key={item.id}
                onClick={() => setEntry({ ...blank, ...item })}
              >
                {item.image && <img src={item.image} alt="" />}
                <span>
                  <strong>{item.title}</strong>
                  <small>
                    {item.category} · {item.date}
                  </small>
                </span>
                <em className={"pc-badge " + item.status}>{item.status}</em>
              </button>
            ))}
          {!collection?.items.length && <Empty>No entries yet.</Empty>}
          <button
            className="pc-secondary"
            onClick={() => {
              if (
                window.confirm(
                  "Show the original captured content again? Your entries will remain saved.",
                )
              )
                perform("POST", `/collection/${section}/${kind}/restore`);
            }}
          >
            Show original content
          </button>
        </div>
        <form
          className="pc-card"
          onSubmit={async (e) => {
            e.preventDefault();
            const { id, ...payload } = entry;
            if (
              await perform(
                "PUT",
                `/collection/${section}/${kind}/${id}`,
                payload,
              )
            )
              setEntry({ ...blank });
          }}
        >
          <h2>{entry.id === "new" ? "Create entry" : "Edit entry"}</h2>
          <label>
            {kind === "team" || kind === "testimonials" ? "Name" : "Title"}
            <input
              required
              maxLength={500}
              value={entry.title}
              onChange={(e) => set("title", e.target.value)}
            />
          </label>
          <label>
            {kind === "team"
              ? "Role / description"
              : kind === "testimonials"
                ? "Testimonial"
                : "Description"}
            <textarea
              rows={5}
              value={entry.description}
              onChange={(e) => set("description", e.target.value)}
              maxLength={10000}
            />
          </label>
          <MediaField
            label="Image"
            value={entry.image || ""}
            onChange={(v) => set("image", v)}
            upload={upload}
          />
          {["downloads", "portfolio"].includes(kind) && (
            <MediaField
              label={kind === "downloads" ? "Download file" : "Project link"}
              value={entry.url || ""}
              onChange={(v) => set("url", v)}
              upload={upload}
              files
            />
          )}
          <div className="pc-two-fields">
            <label>
              Category
              <input
                value={entry.category}
                onChange={(e) => set("category", e.target.value)}
              />
            </label>
            <label>
              Date
              <input
                type="date"
                value={entry.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </label>
          </div>
          <label>
            Status
            <select
              value={entry.status}
              onChange={(e) => set("status", e.target.value)}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </label>
          <button className="pc-primary">
            <Save size={16} />
            {entry.status === "published" ? "Save & publish" : "Save entry"}
          </button>
        </form>
      </div>
    </>
  );
}
function Certificates({
  data,
  perform,
}: {
  data: AdminState;
  perform: Perform;
}) {
  const blank: Certificate = {
      id: "new",
      certificateNumber: "",
      studentName: "",
      course: "",
      issuedAt: new Date().toLocaleDateString("en-CA"),
      active: true,
    },
    [entry, setEntry] = useState(blank),
    [query, setQuery] = useState("");
  return (
    <div className="pc-columns pc-editor-columns">
      <div className="pc-card">
        <div className="pc-card-title">
          <h2>Certificate registry</h2>
          <button onClick={() => setEntry(blank)}>+ Add certificate</button>
        </div>
        <label className="pc-search">
          <Search size={17} />
          <input
            placeholder="Search certificate or student…"
            aria-label="Search certificates"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {data.certificates
          .filter((c) =>
            JSON.stringify(c).toLowerCase().includes(query.toLowerCase()),
          )
          .map((c) => (
            <button
              className="pc-entry-row"
              key={c.id}
              onClick={() => setEntry(c)}
            >
              <span>
                <strong>{c.studentName}</strong>
                <small>
                  {c.certificateNumber} · {c.course}
                </small>
              </span>
              <em
                className={"pc-badge " + (c.active ? "published" : "archived")}
              >
                {c.active ? "Active" : "Revoked"}
              </em>
            </button>
          ))}
        {!data.certificates.length && (
          <Empty>
            Add authoritative certificate records to enable public verification.
          </Empty>
        )}
      </div>
      <form
        className="pc-card"
        onSubmit={async (e) => {
          e.preventDefault();
          const { id, ...payload } = entry;
          if (await perform("PUT", "/certificate/" + id, payload))
            setEntry(blank);
        }}
      >
        <h2>{entry.id === "new" ? "Add certificate" : "Edit certificate"}</h2>
        {(
          ["certificateNumber", "studentName", "course", "issuedAt"] as const
        ).map((key) => (
          <label key={key}>
            {key.replace(/([A-Z])/g, " $1")}
            <input
              required
              type={key === "issuedAt" ? "date" : "text"}
              value={entry[key]}
              onChange={(e) => setEntry({ ...entry, [key]: e.target.value })}
            />
          </label>
        ))}
        <label className="pc-check">
          <input
            type="checkbox"
            checked={entry.active}
            onChange={(e) => setEntry({ ...entry, active: e.target.checked })}
          />
          Active and available for public verification
        </label>
        <button className="pc-primary">Save certificate</button>
      </form>
    </div>
  );
}
function Media({ data, upload }: { data: AdminState; upload: Upload }) {
  const [value, setValue] = useState(""),
    [copied, setCopied] = useState("");
  return (
    <>
      <div className="pc-card">
        <h2>Upload media</h2>
        <p className="pc-muted">
          JPG, PNG, WebP and PDF · up to 8 MB per file.
        </p>
        <MediaField
          label="New media"
          value={value}
          onChange={setValue}
          upload={upload}
          files
        />
      </div>
      <div className="pc-media-grid">
        {data.media.map((m) => (
          <div className="pc-card" key={m.id}>
            {m.type.startsWith("image/") ? (
              <img src={m.url} alt={m.name} />
            ) : (
              <div className="pc-file-icon">
                <Files size={44} />
                <span>PDF</span>
              </div>
            )}
            <strong>{m.name}</strong>
            <small>{(m.bytes / 1024).toFixed(0)} KB</small>
            <input aria-label={"URL for " + m.name} readOnly value={m.url} />
            <button
              className="pc-secondary"
              onClick={() =>
                navigator.clipboard.writeText(m.url).then(() => setCopied(m.id))
              }
            >
              {copied === m.id ? "Copied" : "Copy URL"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
