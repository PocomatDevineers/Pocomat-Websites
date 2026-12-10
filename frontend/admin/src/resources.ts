// The editable data types and their form fields. The generic editor
// (ResourceEditor.tsx) builds the list and the form from these definitions.
// The backend checks every value again (zod schemas in Pocomat-Backend).
import type { AdminSection } from "./AdminLogin";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "image"
  | "file"
  | "url"
  | "list"
  | "curriculum"
  | "boolean"
  | "select";
export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  // Image shown in a round frame on the website (team photos).
  round?: boolean;
}
export interface ResourceKind {
  tab: string;
  label: string;
  singular: string;
  sections: AdminSection[];
  titleField: string;
  subtitle: (doc: Record<string, any>) => string;
  publishable: boolean;
  fields: FieldDef[];
  // The website design has built-in items that can be copied into the empty list.
  copyOriginal?: string;
}

export const PREFIX: Record<AdminSection, string> = {
  academy: "ca",
  study: "abroad",
  devineers: "wd",
};
const status: FieldDef = {
  key: "status",
  label: "Status",
  type: "select",
  options: ["published", "draft", "archived"],
};
const image: FieldDef = { key: "image", label: "Image", type: "image" };

export const KINDS: ResourceKind[] = [
  {
    tab: "courses",
    label: "Courses",
    singular: "course",
    sections: ["academy", "devineers"],
    titleField: "title",
    subtitle: (d) => [d.category, d.duration].filter(Boolean).join(" · "),
    publishable: true,
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug (web address)", type: "text", required: true, placeholder: "web-development" },
      { key: "category", label: "Category", type: "text", required: true },
      { key: "duration", label: "Duration", type: "text" },
      { key: "price", label: "Fee", type: "text" },
      { key: "certification", label: "Certification", type: "text" },
      { key: "overview", label: "Overview", type: "textarea" },
      { key: "highlights", label: "Highlights (one per line)", type: "list" },
      { key: "curriculum", label: "Syllabus (one per line: step | topic)", type: "curriculum" },
      image,
      { key: "rating", label: "Rating (0-5)", type: "number" },
      { key: "reviews", label: "Number of reviews", type: "number" },
      { key: "students", label: "Students (text, e.g. 500+)", type: "text" },
      status,
    ],
  },
  {
    tab: "services",
    label: "Services",
    singular: "service",
    sections: ["devineers"],
    titleField: "title",
    subtitle: (d) => d.description || "",
    publishable: true,
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "icon", label: "Icon name", type: "text", placeholder: "FiGlobe" },
      { key: "order", label: "Order (smaller shows first)", type: "number" },
      status,
    ],
  },
  {
    tab: "team",
    label: "Team",
    singular: "team member",
    sections: ["devineers"],
    titleField: "name",
    subtitle: (d) => d.role || "",
    publishable: true,
    copyOriginal: "Copy current website team",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "role", label: "Role", type: "text", required: true },
      { key: "specialization", label: "Specialization", type: "text" },
      { ...image, label: "Photo", round: true },
      { key: "linkedin", label: "LinkedIn link", type: "url" },
      { key: "instagram", label: "Instagram link", type: "url" },
      { key: "order", label: "Order (smaller shows first)", type: "number" },
      status,
    ],
  },
  {
    tab: "portfolio",
    label: "Portfolio",
    singular: "portfolio item",
    sections: ["devineers"],
    titleField: "title",
    subtitle: (d) => [d.category, d.client].filter(Boolean).join(" · "),
    publishable: true,
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "category", label: "Category", type: "text", required: true, placeholder: "website" },
      { key: "client", label: "Client", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      image,
      { key: "liveUrl", label: "Project link", type: "url" },
      { key: "tech", label: "Technologies (one per line)", type: "list" },
      { key: "featured", label: "Featured (shown first)", type: "boolean" },
      { key: "order", label: "Order", type: "number" },
      status,
    ],
  },
  {
    tab: "news",
    label: "News & notices",
    singular: "notice",
    sections: ["academy", "study", "devineers"],
    titleField: "title",
    subtitle: (d) => [d.tag, d.date && String(d.date).slice(0, 10)].filter(Boolean).join(" · "),
    publishable: true,
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "description", label: "Short description", type: "textarea", required: true },
      { key: "content", label: "Full text", type: "textarea" },
      { key: "tag", label: "Tag", type: "text", placeholder: "General" },
      { key: "date", label: "Date", type: "date" },
      image,
      status,
    ],
  },
  {
    tab: "testimonials",
    label: "Testimonials",
    singular: "testimonial",
    sections: ["academy", "study", "devineers"],
    titleField: "name",
    subtitle: (d) => d.title || "",
    publishable: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "title", label: "Course / role", type: "text" },
      { key: "text", label: "Testimonial", type: "textarea", required: true },
      { key: "rating", label: "Rating (1-5)", type: "number" },
      image,
      status,
    ],
  },
  {
    tab: "downloads",
    label: "Downloads",
    singular: "download",
    sections: ["academy", "study", "devineers"],
    titleField: "name",
    subtitle: (d) => d.description || "",
    publishable: true,
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea" },
      { key: "link", label: "File or link", type: "file", required: true },
      image,
      status,
    ],
  },
  {
    tab: "students",
    label: "Students",
    singular: "student",
    sections: ["academy", "devineers"],
    titleField: "name",
    subtitle: (d) => [d.program, d.registrationNo].filter(Boolean).join(" · "),
    publishable: false,
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "program", label: "Program", type: "text" },
      { key: "dob", label: "Date of birth", type: "text", placeholder: "2060-01-15" },
      { key: "symbolNo", label: "Symbol number", type: "text" },
      { key: "registrationNo", label: "Registration number", type: "text" },
      { key: "imageUrl", label: "Photo", type: "image" },
      { key: "verified", label: "Verified", type: "boolean" },
    ],
  },
  {
    tab: "certificates",
    label: "Certificates",
    singular: "certificate",
    sections: ["academy"],
    titleField: "studentName",
    subtitle: (d) => [d.certificateCode, d.course].filter(Boolean).join(" · "),
    publishable: false,
    fields: [
      { key: "certificateCode", label: "Certificate ID", type: "text", required: true, placeholder: "PCM-2026-0001" },
      { key: "studentName", label: "Student name", type: "text", required: true },
      { key: "course", label: "Course", type: "text", required: true },
      { key: "nepaliDate", label: "Issue date (B.S.)", type: "text", required: true, placeholder: "2083-05-01" },
      { key: "issueDate", label: "Issue date (A.D.)", type: "date" },
      { key: "startDate", label: "Start date (A.D.)", type: "date" },
      { key: "endDate", label: "End date (A.D.)", type: "date" },
      { key: "nepaliStartDate", label: "Start date (B.S.)", type: "text" },
      { key: "nepaliEndDate", label: "End date (B.S.)", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "photoUrl", label: "Student photo", type: "image" },
      { key: "status", label: "Status", type: "select", options: ["Verified", "Revoked"] },
    ],
  },
];

export const kindsFor = (section: AdminSection) =>
  KINDS.filter((k) => k.sections.includes(section));
export const endpointFor = (section: AdminSection, kind: ResourceKind) =>
  "/" + PREFIX[section] + "-" + kind.tab;
