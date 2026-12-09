import axios from "axios";
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});
export type RequestKind =
  | "contact"
  | "enrollment"
  | "quote"
  | "academy-contact"
  | "academy-enrollment"
  | "study-contact"
  | "study-eligibility"
  | "consultation"
  | "verification";
export async function submitRequest(
  kind: RequestKind,
  data: Record<string, string>,
) {
  const response = await api.post<{
    success: boolean;
    reference?: string;
    message?: string;
    verified?: boolean;
    certificate?: Record<string, string>;
  }>(`/${kind}`, data);
  return response.data;
}
