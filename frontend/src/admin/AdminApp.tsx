"use client";
import {
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { Link, Navigate, useLocation, useNavigate } from "@/lib/router";
import {
  LayoutDashboard,
  Inbox,
  Files,
  Newspaper,
  Download,
  Users,
  Layers,
  Tag,
  PanelsTopLeft,
  MessageSquare,
  GraduationCap,
  BadgeCheck,
  BookOpen,
  Briefcase,
  ShieldCheck,
  Image,
  History,
  LogOut,
  ExternalLink,
  RefreshCw,
  Menu,
  X,
  Save,
  Search,
  Sun,
  Moon,
  Trash2,
  Check,
  Ban,
  MailOpen,
  Mail,
  UserPlus,
} from "lucide-react";
import AdminLogin, { sectionInfo, type AdminSection } from "./AdminLogin";
import {
  publicPath,
  adminApi,
  dataApi,
  setCsrf,
  message,
  downloadFile,
  type Session,
  type AdminState,
  type AdminAccount,
  type Page,
  type RequestEntry,
} from "./api";
import { MediaField, type Upload } from "./MediaField";
import { ResourceEditor } from "./ResourceEditor";
import { kindsFor } from "./resources";
import "./admin.css";
type Perform = (
  method: string,
  path: string,
  data?: unknown,
  versioned?: boolean,
) => Promise<boolean>;
// Runs an action on a resource endpoint (e.g. accept an enrollment).
type Act = (method: string, url: string, data?: unknown) => Promise<boolean>;
const kindIcons: Record<string, typeof Inbox> = {
  courses: BookOpen,
  services: Briefcase,
  "team-groups": Layers,
  "team-roles": Tag,
  team: Users,
  portfolio: PanelsTopLeft,
  news: Newspaper,
  testimonials: MessageSquare,
  downloads: Download,
  students: GraduationCap,
  certificates: BadgeCheck,
};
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
  const [dark, setDark] = useState(true);
  const [themeLoaded, setThemeLoaded] = useState(false);
  useEffect(() => {
    setDark(localStorage.getItem("pocomat-admin-theme") !== "light");
    setThemeLoaded(true);
  }, []);
  useEffect(() => {
    if (!themeLoaded) return;
    const wasDark = document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("pocomat-admin-theme", dark ? "dark" : "light");
    return () => {
      document.documentElement.classList.toggle("dark", wasDark);
    };
  }, [dark, themeLoaded]);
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
    setNotice("");
    setError("");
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
      setCsrf(session.csrf);
      refresh().catch((e) => setError(message(e)));
    } else setCsrf(undefined);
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
  const act: Act = async (method, url, body) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await dataApi.request({ method, url, data: body });
      await refresh();
      setNotice("Done.");
      return true;
    } catch (e) {
      setError(message(e));
      return false;
    } finally {
      setBusy(false);
    }
  };
  const upload: Upload = async (file) => {
    if (file.size > 8 * 1024 * 1024)
      throw new Error("Choose a file smaller than 8 MB.");
    const response = await adminApi.post("/media", file, {
      headers: {
        "Content-Type": file.type,
        "x-file-name": encodeURIComponent(file.name),
      },
    });
    refresh().catch(() => {});
    return response.data.url;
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
  const kinds = kindsFor(section);
  const superAdmin = (data?.role || session.role) === "super-admin";
  const visibleTabs: [string, string, typeof Inbox][] = [
    ["dashboard", "Overview", LayoutDashboard],
    ["requests", "Requests", Inbox],
    ["pages", "Page editor", Files],
    ...kinds.map((k) => [k.tab, k.label, kindIcons[k.tab]] as [string, string, typeof Inbox]),
    ["media", "Media library", Image],
    ["activity", "Activity", History],
    ...(superAdmin ? [["admins", "Admins", ShieldCheck] as [string, string, typeof Inbox]] : []),
  ];
  const kind = kinds.find((k) => k.tab === tab);
  let content: ReactNode = <p>Loading your dashboard…</p>;
  if (data) {
    if (tab === "dashboard")
      content = <Overview data={data} base={info.base} section={section} />;
    else if (tab === "requests")
      content = <Requests data={data} act={act} />;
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
    else if (kind)
      content = (
        <ResourceEditor key={section + kind.tab} section={section} kind={kind} upload={upload} />
      );
    else if (tab === "media") content = <Media data={data} upload={upload} />;
    else if (tab === "admins" && superAdmin)
      content = <AdminAccounts self={session.email || ""} />;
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
                  {data?.requests.filter((r) => ["new", "pending"].includes(r.status))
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
const who = (r: RequestEntry) => r.payload.fullName || r.payload.name || r.kind;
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
            data.requests.filter((r) => ["new", "pending"].includes(r.status)).length,
            Inbox,
          ],
          ["Website pages", data.pagesCatalogue.length, Files],
          ["Published entries", data.published, Newspaper],
          ["Uploaded files", data.media.length, Image],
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
            data.requests.slice(0, 5).map((r) => (
              <div className="pc-audit" key={r.id}>
                <div>
                  <strong>{who(r)}</strong>
                  <small>
                    {r.kind} · {r.payload.email || r.payload.phone}
                  </small>
                </div>
                <span className={"pc-badge " + r.status}>{r.status}</span>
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
            Backups include page edits, lists and requests. Uploaded files stay in Cloudinary.
          </p>
        </div>
      </div>
    </>
  );
}
const STATUSES = ["new", "read", "pending", "accepted", "rejected"];
function Requests({ data, act }: { data: AdminState; act: Act }) {
  const [query, setQuery] = useState(""),
    [status, setStatus] = useState("all"),
    [kind, setKind] = useState("all"),
    [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = data.requests.find((r) => r.id === selectedId) || null;
  const rows = data.requests.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (kind === "all" || r.kind === kind) &&
      JSON.stringify(r).toLowerCase().includes(query.toLowerCase()),
  );
  function exportCsv() {
    const columns = [
      "id",
      "kind",
      "createdAt",
      "status",
      ...new Set(rows.flatMap((r) => Object.keys(r.payload))),
    ];
    const escape = (value: string) =>
      '"' +
      (/^[=+\-@\t\r]/.test(value) ? "'" + value : value).replaceAll('"', '""') +
      '"';
    downloadFile(
      "﻿" +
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
  const base = selected ? `/${selected.resource}/${selected.id}` : "";
  const enrollment = selected?.resource.endsWith("-enrollments");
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
          {STATUSES.map((s) => (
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
                  <strong>{who(r)}</strong>
                  <small>{r.payload.email || r.payload.phone}</small>
                </td>
                <td>{r.kind}</td>
                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                <td>
                  <span className={"pc-badge " + r.status}>{r.status}</span>
                </td>
                <td>
                  <button onClick={() => setSelectedId(r.id)}>View →</button>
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
              <h2>{selected.kind}</h2>
              <button
                aria-label="Close request"
                onClick={() => setSelectedId(null)}
              >
                <X />
              </button>
            </div>
            <p className="pc-muted">
              Received {new Date(selected.createdAt).toLocaleString()} ·{" "}
              <span className={"pc-badge " + selected.status}>{selected.status}</span>
            </p>
            <dl className="pc-details">
              {Object.entries(selected.payload).map(([key, value]) => (
                <div key={key}>
                  <dt>{key.replace(/([A-Z])/g, " $1")}</dt>
                  <dd>{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <div className="pc-form-actions">
              {enrollment ? (
                <>
                  <button
                    className="pc-primary"
                    disabled={selected.status === "accepted"}
                    onClick={() => act("PUT", base + "/accept")}
                  >
                    <Check size={16} />
                    Accept (adds a student)
                  </button>
                  <button
                    className="pc-secondary"
                    disabled={selected.status === "rejected"}
                    onClick={() => act("PUT", base + "/reject")}
                  >
                    <Ban size={16} />
                    Reject
                  </button>
                </>
              ) : selected.status === "read" ? (
                <button className="pc-secondary" onClick={() => act("PATCH", base + "/read", { read: false })}>
                  <Mail size={16} />
                  Mark as new
                </button>
              ) : (
                <button className="pc-primary" onClick={() => act("PATCH", base + "/read", { read: true })}>
                  <MailOpen size={16} />
                  Mark as read
                </button>
              )}
              <button
                className="pc-secondary"
                onClick={async () => {
                  if (
                    window.confirm("Delete this request permanently?") &&
                    (await act("DELETE", base))
                  )
                    setSelectedId(null);
                }}
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
            {enrollment && (
              <p className="pc-muted">
                Rejected enrollments are deleted automatically after 24 hours.
              </p>
            )}
          </section>
        </div>
      )}
    </>
  );
}
const SECTION_LABELS = { ca: "Computer Academy", abroad: "Abroad Study", wd: "Web Devineers" } as const;
type Code = keyof typeof SECTION_LABELS;
// Super admin only: add, edit and remove admin accounts.
function AdminAccounts({ self }: { self: string }) {
  const blank = { id: "", name: "", email: "", password: "", sections: [] as Code[] };
  const [admins, setAdmins] = useState<AdminAccount[] | null>(null),
    [form, setForm] = useState(blank),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  const load = () =>
    adminApi
      .get("/admins")
      .then((r) => setAdmins(r.data))
      .catch((e) => setError(message(e)));
  useEffect(() => {
    load();
  }, []);
  async function run(task: () => Promise<unknown>, done: string) {
    setError("");
    setNotice("");
    try {
      await task();
      await load();
      setForm(blank);
      setNotice(done);
    } catch (e) {
      setError(message(e));
    }
  }
  const editing = admins?.find((a) => a.id === form.id);
  return (
    <>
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
      <div className="pc-columns pc-editor-columns">
        <div className="pc-card">
          <div className="pc-card-title">
            <h2>Admin accounts</h2>
            <button onClick={() => setForm(blank)}>
              <UserPlus size={16} /> Add admin
            </button>
          </div>
          {admins?.map((a) => (
            <button
              className={"pc-entry-row" + (form.id === a.id ? " selected" : "")}
              key={a.id}
              onClick={() => setForm({ id: a.id, name: a.name, email: a.email, password: "", sections: a.sections })}
            >
              <span>
                <strong>{a.name}</strong>
                <small>
                  {a.email} · {a.sections.map((s) => SECTION_LABELS[s]).join(", ")}
                </small>
              </span>
              <em className={"pc-badge " + (a.role === "super-admin" ? "published" : "draft")}>{a.role}</em>
            </button>
          ))}
        </div>
        <form
          className="pc-card"
          onSubmit={(e) => {
            e.preventDefault();
            const body = {
              name: form.name,
              sections: form.sections,
              ...(form.password ? { password: form.password } : {}),
            };
            run(
              () =>
                form.id
                  ? adminApi.put("/admins/" + form.id, body)
                  : adminApi.post("/admins", { ...body, email: form.email }),
              form.id ? "Admin updated." : "Admin added. They can now sign in with their email and password.",
            );
          }}
        >
          <h2>{form.id ? "Edit admin" : "Add admin"}</h2>
          <label>
            Name *
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            Email *
            <input
              required
              type="email"
              disabled={!!form.id}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label>
            {form.id ? "New password (leave blank to keep current)" : "Password *"}
            <input
              required={!form.id}
              type="password"
              minLength={6}
              placeholder={form.id ? "Leave blank to keep unchanged" : "Min 6 characters"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>
          <p className="pc-muted">Sections this admin can sign in to:</p>
          {(Object.keys(SECTION_LABELS) as Code[]).map((code) => (
            <label className="pc-check" key={code}>
              <input
                type="checkbox"
                disabled={editing?.role === "super-admin"}
                checked={form.sections.includes(code)}
                onChange={(e) =>
                  setForm({
                    ...form,
                    sections: e.target.checked
                      ? [...form.sections, code]
                      : form.sections.filter((s) => s !== code),
                  })
                }
              />
              {SECTION_LABELS[code]}
            </label>
          ))}
          <div className="pc-form-actions">
            <button className="pc-primary" disabled={!form.sections.length}>
              <Save size={16} />
              {form.id ? "Save admin" : "Add admin"}
            </button>
            {form.id && editing?.role !== "super-admin" && editing?.email !== self && (
              <button
                type="button"
                className="pc-secondary"
                onClick={() =>
                  window.confirm(`Remove ${form.email}? They will be signed out.`) &&
                  run(() => adminApi.delete("/admins/" + form.id), "Admin removed.")
                }
              >
                <Trash2 size={16} />
                Remove
              </button>
            )}
          </div>
        </form>
      </div>
    </>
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
