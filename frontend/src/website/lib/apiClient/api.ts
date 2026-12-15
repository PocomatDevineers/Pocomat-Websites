import axios from "axios";
import { API_BASE } from "./base";

export const api = axios.create({
  baseURL: API_BASE,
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

export interface SubmitResult {
  success: boolean;
  reference?: string;
  message?: string;
  verified?: boolean;
  certificate?: Record<string, string>;
}

type Fields = Record<string, string>;
const pick = (data: Fields, map: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(map)
      .filter(([from]) => data[from] !== undefined)
      .map(([from, to]) => [to, data[from]]),
  );
const enrollment = {
  fullName: "fullName",
  email: "email",
  phone: "phone",
  address: "address",
  qualification: "qualification",
  course: "course",
  preferredTime: "preferredTime",
  guardian: "guardianName",
  notes: "notes",
};
const contact = { fullName: "name", email: "email", phone: "phone", subject: "subject", message: "message" };

// Each website form, the backend endpoint it posts to, and how its field
// names map to the database field names (form name -> API name).
export const FORM_ENDPOINTS: Record<
  Exclude<RequestKind, "verification">,
  { endpoint: string; body: (data: Fields) => Record<string, unknown> }
> = {
  contact: { endpoint: "/wd-contacts", body: (d) => pick(d, contact) },
  "academy-contact": { endpoint: "/ca-contacts", body: (d) => pick(d, contact) },
  enrollment: { endpoint: "/wd-enrollments", body: (d) => pick(d, enrollment) },
  "academy-enrollment": { endpoint: "/ca-enrollments", body: (d) => pick(d, enrollment) },
  quote: {
    endpoint: "/wd-quotes",
    body: (d) =>
      pick(d, { fullName: "fullName", email: "email", phone: "phone", service: "service", budget: "budget", timeline: "timeline", details: "details" }),
  },
  "study-contact": {
    endpoint: "/abroad-contacts",
    body: (d) => pick(d, { fullName: "name", email: "email", phone: "phone", location: "location", age: "age", message: "message" }),
  },
  consultation: {
    endpoint: "/abroad-seat-bookings",
    body: (d) =>
      pick(d, { fullName: "fullName", email: "email", phone: "phone", location: "location", preferredTime: "preferredBatch", course: "course", bookingType: "type" }),
  },
  "study-eligibility": {
    endpoint: "/abroad-applications",
    body: (d) => ({
      ...pick(d, {
        fullName: "fullName",
        email: "email",
        phone: "phone",
        qualification: "qualification",
        gpa: "gpa",
        completionYear: "completionYear",
        destination: "destination",
        intake: "intake",
        takenTest: "englishTest",
        testType: "testType",
        score: "score",
      }),
      agreeToContact: d.consent === "on",
    }),
  },
};

export async function submitRequest(kind: RequestKind, data: Fields): Promise<SubmitResult> {
  if (kind === "verification") {
    const code = encodeURIComponent((data.certificate || "").trim());
    const response = await api.get<SubmitResult>(`/ca-certificates/verify/${code}`, {
      // "not found" is an answer for the visitor, not an error
      validateStatus: (status) => status === 200 || status === 404,
    });
    return { ...response.data, success: true, verified: response.data.verified === true };
  }
  const form = FORM_ENDPOINTS[kind];
  const response = await api.post<SubmitResult>(form.endpoint, form.body(data));
  return response.data;
}

// "Check my application": the reference from the form and the email the visitor used.
export interface RequestStatus {
  reference: string;
  kind: string;
  section: "academy" | "study" | "devineers";
  sectionName: string;
  status: "pending" | "accepted" | "rejected" | "received" | "seen";
  course?: string;
  submittedAt: string;
}
export async function checkStatus(reference: string, email: string): Promise<RequestStatus> {
  const response = await api.post<RequestStatus>("/status", {
    reference: reference.trim(),
    email: email.trim(),
  });
  return response.data;
}
