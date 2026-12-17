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
  | "select"
  | "relation";
export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  placeholder?: string;
  // Image shown in a round frame on the website (team photos).
  round?: boolean;
  defaultValue?: string | boolean;
  nullable?: boolean;
  relation?: {
    endpoint: string;
    label: (doc: Record<string, any>) => string;
    emptyText?: string;
  };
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
    tab: "team-groups",
    label: "Team groups",
    singular: "team group",
    sections: ["devineers"],
    titleField: "name",
    subtitle: (d) =>
      [d.layout === "spotlight" ? "Spotlight" : "Grid", `Order ${d.order ?? 0}`, d.visible === false ? "Hidden" : "Visible"]
        .filter(Boolean)
        .join(" · "),
    publishable: false,
    fields: [
      { key: "name", label: "Group name", type: "text", required: true, placeholder: "Leadership" },
      { key: "order", label: "Order (smaller shows first)", type: "number", placeholder: "1" },
      { key: "layout", label: "Card layout", type: "select", options: ["grid", "spotlight"] },
      { key: "visible", label: "Visible on website", type: "boolean", defaultValue: true },
    ],
  },
  {
    tab: "team-roles",
    label: "Team roles",
    singular: "team role",
    sections: ["devineers"],
    titleField: "title",
    subtitle: (d) =>
      [d.groupInfo?.name, d.rank !== undefined ? `Rank ${d.rank}` : ""]
        .filter(Boolean)
        .join(" · "),
    publishable: false,
    fields: [
      { key: "title", label: "Role title", type: "text", required: true, placeholder: "Senior Developer" },
      {
        key: "group",
        label: "Group",
        type: "relation",
        required: true,
        relation: {
          endpoint: "/wd-team-groups",
          label: (g) => g.name,
          emptyText: "Create a team group first",
        },
      },
      { key: "rank", label: "Rank within group (smaller shows first)", type: "number", placeholder: "1" },
    ],
  },
  {
    tab: "team",
    label: "Team",
    singular: "team member",
    sections: ["devineers"],
    titleField: "name",
    subtitle: (d) =>
      [
        d.roleInfo ? d.roleInfo.title : "No role",
        d.roleInfo?.groupName,
        d.featured ? "Featured" : "",
        d.specialization,
      ]
        .filter(Boolean)
        .join(" · "),
    publishable: true,
    copyOriginal: "Copy current website team",
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      {
        key: "roleId",
        label: "Role",
        type: "relation",
        required: true,
        relation: {
          endpoint: "/wd-team-roles",
          label: (r) => (r.groupInfo?.name ? `${r.title} (${r.groupInfo.name})` : r.title),
          emptyText: "Create a team role first",
        },
      },
      { key: "specialization", label: "Specialization", type: "text", placeholder: "MERN Stack Development" },
      { key: "experience", label: "Experience", type: "text", placeholder: "3+ Years" },
      { key: "bio", label: "Bio / About", type: "textarea", placeholder: "Short background or highlights about this team member" },
      { key: "skills", label: "Skills (one per line)", type: "list", placeholder: "React\nNode.js\nUI/UX" },
      { ...image, label: "Photo", round: true },
      { key: "linkedin", label: "LinkedIn link", type: "url", placeholder: "https://linkedin.com/in/..." },
      { key: "instagram", label: "Instagram link", type: "url", placeholder: "https://instagram.com/..." },
      { key: "github", label: "GitHub link", type: "url", placeholder: "https://github.com/..." },
      { key: "website", label: "Portfolio / Website link", type: "url", placeholder: "https://..." },
      { key: "email", label: "Email address", type: "text", placeholder: "name@pocomat.com" },
      {
        key: "order",
        label: "Manual order override (optional, smaller shows first)",
        type: "number",
        nullable: true,
        placeholder: "Leave blank to sort by role rank",
      },
      { key: "featured", label: "Featured on home page", type: "boolean", defaultValue: false },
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
