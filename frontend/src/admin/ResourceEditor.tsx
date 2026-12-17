"use client";
// One editor for every data type (courses, news, team, certificates, ...).
// Left: the saved items. Right: the form, built from the field list in resources.ts.
// It talks to the API endpoints, e.g. GET/POST /api/ca-courses,
// PUT/DELETE /api/ca-courses/:id.
import { useEffect, useState } from "react";
import { Plus, Save, Search, Trash2 } from "lucide-react";
import { dataApi, message, previewSrc } from "./api";
import { MediaField, type Upload } from "./MediaField";
import { endpointFor, type FieldDef, type ResourceKind } from "./resources";
import type { AdminSection } from "./AdminLogin";

type Doc = Record<string, any>;
type FormValues = Record<string, string | boolean>;

// Database value -> what the form input shows.
export function toForm(fields: FieldDef[], doc: Doc = {}): FormValues {
  return Object.fromEntries(
    fields.map((f) => {
      const v = doc[f.key];
      if (f.type === "boolean") return [f.key, v === undefined ? !!f.defaultValue : !!v];
      if (f.type === "list") return [f.key, (v || []).join("\n")];
      if (f.type === "curriculum")
        return [
          f.key,
          (v || [])
            .map((c: Doc) => (c.step ? `${c.step} | ${c.title}` : c.title))
            .join("\n"),
        ];
      if (f.type === "date") return [f.key, v ? String(v).slice(0, 10) : ""];
      if (f.type === "select") return [f.key, v ?? f.options![0]];
      if (f.type === "relation")
        return [
          f.key,
          v && typeof v === "object" && "_id" in v ? String(v._id) : v ? String(v) : "",
        ];
      return [f.key, v === undefined || v === null ? "" : String(v)];
    }),
  );
}

// Form values -> what the API expects. Empty dates and numbers are left out (or nulled when nullable).
export function toPayload(fields: FieldDef[], values: FormValues, includeNulls = false): Doc {
  const body: Doc = {};
  for (const f of fields) {
    const v = values[f.key];
    if (f.type === "boolean") body[f.key] = !!v;
    else if (f.type === "number") {
      if (String(v).trim() !== "") body[f.key] = Number(v);
      else if (f.nullable && includeNulls) body[f.key] = null;
    } else if (f.type === "date") {
      if (v) body[f.key] = v;
    } else if (f.type === "relation") {
      if (String(v).trim() !== "") body[f.key] = String(v).trim();
    } else if (f.type === "list")
      body[f.key] = String(v)
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    else if (f.type === "curriculum")
      body[f.key] = String(v)
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [step, ...rest] = line.split("|");
          return rest.length
            ? { step: step.trim(), title: rest.join("|").trim() }
            : { step: "", title: step.trim() };
        });
    else body[f.key] = String(v ?? "");
  }
  return body;
}

export function ResourceEditor({
  section,
  kind,
  upload,
}: {
  section: AdminSection;
  kind: ResourceKind;
  upload: Upload;
}) {
  const endpoint = endpointFor(section, kind);
  const [items, setItems] = useState<Doc[] | null>(null),
    [relations, setRelations] = useState<Record<string, Doc[]>>({}),
    [editing, setEditing] = useState<string | null>(null),
    [values, setValues] = useState<FormValues>(() => toForm(kind.fields)),
    [query, setQuery] = useState(""),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false);

  async function load() {
    const relationFields = kind.fields.filter((f) => f.type === "relation" && f.relation);
    const [response, ...relResponses] = await Promise.all([
      dataApi.get(endpoint, {
        params: kind.publishable ? { all: "true" } : undefined,
      }),
      ...relationFields.map((f) => dataApi.get(f.relation!.endpoint)),
    ]);
    setItems(response.data);
    if (relationFields.length) {
      setRelations(
        Object.fromEntries(relationFields.map((f, i) => [f.key, relResponses[i].data || []])),
      );
    } else {
      setRelations({});
    }
    return response.data as Doc[];
  }
  useEffect(() => {
    setItems(null);
    load().catch((e) => setError(message(e)));
  }, [endpoint]);

  const select = (doc: Doc | null) => {
    setEditing(doc ? String(doc._id) : null);
    setValues(toForm(kind.fields, doc || {}));
    setError("");
    setNotice("");
  };
  async function save() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const body = toPayload(kind.fields, values, !!editing);
      const response = editing
        ? await dataApi.put(`${endpoint}/${editing}`, body)
        : await dataApi.post(endpoint, body);
      await load();
      select(response.data);
      setNotice(`${kind.singular[0].toUpperCase() + kind.singular.slice(1)} saved.`);
      window.dispatchEvent(new Event("pocomat-content-updated"));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  async function remove() {
    if (!editing || !window.confirm(`Delete this ${kind.singular}? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await dataApi.delete(`${endpoint}/${editing}`);
      await load();
      select(null);
      setNotice(`${kind.singular[0].toUpperCase() + kind.singular.slice(1)} deleted.`);
      window.dispatchEvent(new Event("pocomat-content-updated"));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  // Copies the items built into the website design (team) into the empty list.
  async function copyOriginal() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await dataApi.post(`${endpoint}/import-original`);
      await load();
      setNotice(`Copied ${response.data.length} items. Open one to change its photo or details.`);
      window.dispatchEvent(new Event("pocomat-content-updated"));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  const set = (key: string, value: string | boolean) =>
    setValues((old) => ({ ...old, [key]: value }));
  const rows = (items || []).filter((d) =>
    JSON.stringify(d).toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <div className="pc-toolbar">
        <p className="pc-muted">
          {kind.publishable
            ? "Published items appear on the website. While nothing is published, the original page section is shown."
            : kind.tab.startsWith("team-")
              ? "Manage team hierarchy groups and roles shown on the website."
              : "Only admins can see these records."}
        </p>
        <button className="pc-primary" onClick={() => select(null)}>
          <Plus size={16} />
          New {kind.singular}
        </button>
      </div>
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
            <h2>{kind.label}</h2>
            <small className="pc-muted">{items ? items.length : "…"}</small>
          </div>
          <label className="pc-search">
            <Search size={16} />
            <input
              aria-label={"Search " + kind.label}
              placeholder="Search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          {items === null && <div className="pc-empty">Loading…</div>}
          {rows.map((doc) => {
            const picture = doc.image || doc.imageUrl || doc.photoUrl;
            const state = doc.status || (doc.verified === false ? "unverified" : "");
            const missingRole = kind.tab === "team" && !doc.roleInfo;
            return (
              <button
                key={doc._id}
                className={"pc-entry-row" + (editing === String(doc._id) ? " selected" : "")}
                onClick={() => select(doc)}
              >
                {picture && <img src={previewSrc(picture)} alt="" className={kind.tab === "team" ? "round" : ""} />}
                <span>
                  <strong>{doc[kind.titleField]}</strong>
                  <small>{kind.subtitle(doc)}</small>
                </span>
                {missingRole && <em className="pc-badge unverified">No role</em>}
                {state && <em className={"pc-badge " + state}>{state}</em>}
              </button>
            );
          })}
          {items?.length === 0 &&
            (kind.copyOriginal ? (
              <div className="pc-empty">
                <p>
                  The website still shows the {kind.label.toLowerCase()} from its original design.
                  Copy it here to change photos and details. The design stays the same.
                </p>
                <button className="pc-primary" disabled={busy} onClick={copyOriginal}>
                  {kind.copyOriginal}
                </button>
              </div>
            ) : (
              <div className="pc-empty">Nothing here yet.</div>
            ))}
        </div>
        <form
          className="pc-card"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <fieldset disabled={busy} className="pc-admin-fieldset">
            <h2>{editing ? `Edit ${kind.singular}` : `New ${kind.singular}`}</h2>
            {kind.fields.map((f) => (
              <FieldInput
                key={f.key}
                field={f}
                value={values[f.key]}
                optionsDocs={relations[f.key]}
                set={set}
                upload={upload}
              />
            ))}
            <div className="pc-form-actions">
              <button className="pc-primary">
                <Save size={16} />
                Save {kind.singular}
              </button>
              {editing && (
                <button type="button" className="pc-secondary" onClick={remove}>
                  <Trash2 size={16} />
                  Delete
                </button>
              )}
            </div>
          </fieldset>
        </form>
      </div>
    </>
  );
}

function FieldInput({
  field: f,
  value,
  optionsDocs,
  set,
  upload,
}: {
  field: FieldDef;
  value: string | boolean;
  optionsDocs?: Doc[];
  set: (key: string, value: string | boolean) => void;
  upload: Upload;
}) {
  const label = f.label + (f.required ? " *" : "");
  if (f.type === "relation" && f.relation) {
    const list = optionsDocs || [];
    return (
      <label>
        {label}
        <select
          required={f.required}
          value={String(value)}
          onChange={(e) => set(f.key, e.target.value)}
        >
          <option value="">
            {list.length ? `Select ${f.label.toLowerCase()}…` : f.relation.emptyText || "None available"}
          </option>
          {list.map((doc) => (
            <option key={doc._id} value={String(doc._id)}>
              {f.relation!.label(doc)}
            </option>
          ))}
        </select>
      </label>
    );
  }
  if (f.type === "image" || f.type === "file")
    return (
      <MediaField
        label={label}
        value={String(value)}
        onChange={(v) => set(f.key, v)}
        upload={upload}
        files={f.type === "file"}
        required={f.required}
        round={f.round}
        removable={!f.required}
      />
    );
  if (f.type === "boolean")
    return (
      <label className="pc-check">
        <input type="checkbox" checked={!!value} onChange={(e) => set(f.key, e.target.checked)} />
        {f.label}
      </label>
    );
  if (f.type === "select")
    return (
      <label>
        {label}
        <select value={String(value)} onChange={(e) => set(f.key, e.target.value)}>
          {f.options!.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
    );
  if (["textarea", "list", "curriculum"].includes(f.type))
    return (
      <label>
        {label}
        <textarea
          rows={f.type === "textarea" ? 5 : 4}
          required={f.required}
          value={String(value)}
          placeholder={f.placeholder}
          onChange={(e) => set(f.key, e.target.value)}
        />
      </label>
    );
  return (
    <label>
      {label}
      <input
        type={f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "url" ? "url" : "text"}
        step={f.type === "number" ? "any" : undefined}
        required={f.required}
        value={String(value)}
        placeholder={f.placeholder}
        onChange={(e) => set(f.key, e.target.value)}
      />
    </label>
  );
}
