import axios from "axios";

// In development Vite forwards /api to the backend. For an API on another
// domain set VITE_API_BASE, for example https://api.pocomat.com/api
const API_BASE: string = import.meta.env.VITE_API_BASE || "/api";

// /api/admin/... : sign-in, page editor, media, inbox, admin accounts
export const adminApi = axios.create({
  baseURL: API_BASE + "/admin",
  withCredentials: true,
  timeout: 20000,
});
// /api/<resource> : courses, news, enrollments, certificates, ...
export const dataApi = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  timeout: 20000,
});
// Every change must carry the CSRF token from sign-in.
export function setCsrf(token?: string) {
  for (const client of [adminApi, dataApi]) {
    if (token) client.defaults.headers.common["x-csrf-token"] = token;
    else delete client.defaults.headers.common["x-csrf-token"];
  }
}

export interface Session {
  authenticated: boolean;
  configured?: boolean;
  email?: string;
  name?: string;
  role?: "super-admin" | "admin";
  section?: string;
  csrf?: string;
}
export interface Field {
  id: string;
  selector: string;
  tag: string;
  index: number;
  attribute: string;
  value: string;
  label: string;
}
export interface Page {
  path: string;
  title: string;
  section: string;
  fieldCount?: number;
  fields: Field[];
}
export interface RequestEntry {
  id: string;
  resource: string;
  kind: string;
  createdAt: string;
  status: "new" | "read" | "pending" | "accepted" | "rejected";
  payload: Record<string, string>;
}
export interface AdminState {
  revision: number;
  role?: "super-admin" | "admin";
  pages: Record<string, { title?: string; fields: Record<string, string> }>;
  media: {
    id: string;
    name: string;
    url: string;
    type: string;
    bytes: number;
  }[];
  audit: { at: string; action: string; email: string }[];
  requests: RequestEntry[];
  pagesCatalogue: Page[];
  published: number;
}
export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  role: "super-admin" | "admin";
  sections: ("ca" | "abroad" | "wd")[];
}
export function message(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    return data?.message || "The server could not complete this request.";
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}
export function downloadFile(
  data: BlobPart,
  name: string,
  type = "application/json",
) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Preview address for an image: website files (/assets/...) come from the website.
export function previewSrc(url: string) {
  return url.startsWith("/assets/") ? publicPath(url) : url;
}

export function publicPath(path: string) {
  const configured = import.meta.env.VITE_WEBSITE_URL;
  if (configured) return new URL(path, configured).href;
  if (import.meta.env.DEV && window.location.port === "5174")
    return new URL(
      path,
      window.location.protocol + "//" + window.location.hostname + ":5173",
    ).href;
  return path;
}
