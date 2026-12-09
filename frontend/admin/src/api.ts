import axios from "axios";
export const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api/admin",
  withCredentials: true,
  timeout: 20000,
});
export interface Session {
  authenticated: boolean;
  configured?: boolean;
  email?: string;
  section?: string;
  csrf?: string;
}
export interface Entry {
  id: string;
  title: string;
  description?: string;
  image?: string;
  url?: string;
  category?: string;
  date?: string;
  status: "draft" | "published" | "archived";
}
export interface Certificate {
  id: string;
  certificateNumber: string;
  studentName: string;
  course: string;
  issuedAt: string;
  active: boolean;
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
  kind: string;
  createdAt: string;
  status?: string;
  notes?: string;
  payload: Record<string, string>;
}
export interface AdminState {
  revision: number;
  pages: Record<string, { title?: string; fields: Record<string, string> }>;
  collections: Record<string, { managed: boolean; items: Entry[] }>;
  certificates: Certificate[];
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
}
export function message(error: unknown) {
  return axios.isAxiosError(error)
    ? error.response?.data?.message ||
        "The server could not complete this request."
    : error instanceof Error
      ? error.message
      : "Something went wrong.";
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
