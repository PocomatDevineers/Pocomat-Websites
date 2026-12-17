// zod schemas: what each endpoint accepts. Anything not listed is refused
// (.strict()), so a visitor cannot sneak in a field like status: "accepted".
import { z } from "zod";

export const text = (min = 1, max = 200) =>
  z
    .string()
    .trim()
    .min(min, `Please enter at least ${min} characters.`)
    .max(max, "This value is too long.");
const optionalText = (max = 200) => z.string().trim().max(max, "This value is too long.").optional();
export const email = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .max(200);
const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d ()-]{7,25}$/, "Please enter a valid phone number.")
  .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number.");

// A link must be a site path (/...), http(s), mailto: or tel:. This blocks javascript: links.
export const safeUrl = (value: string) =>
  !value ||
  (/^\/(?!\/)/.test(value) && !/[\\\s<>"']/.test(value)) ||
  /^https?:\/\/[^\s<>"']+$/i.test(value) ||
  /^(mailto:|tel:)[^\s<>"']+$/i.test(value);
const url = z
  .string()
  .trim()
  .max(2000)
  .refine(safeUrl, "Use a site path (/...) or an http(s) link.");
const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}(T[\d:.]+Z?)?$/, "Use a valid date.")
  .refine((v) => !Number.isNaN(new Date(v).getTime()), "Use a valid date.");
const status = z.enum(["draft", "published", "archived"]);

// ---------- Public website forms ----------
const qualification = z.enum([
  "Below SEE",
  "SEE / SLC",
  "+2 / Intermediate",
  "Bachelor's",
  "Master's",
  "Other",
]);
const preferredTime = z.enum(["Morning", "Day", "Evening"]);
const devineersCourses = z.enum([
  "Web Development",
  "UI/UX Design",
  "Graphic Design",
  "SEO Optimization",
  "Custom App Development",
  "E-Commerce Solutions",
]);
const academyCourses = z.enum([
  "Professional Computer Course",
  "Diploma In Computer Application",
  "Accounting Courses",
  "Database Management",
  "LokSewa Computer Course",
  "Special Office Reception",
]);
const contact = {
  name: text(2),
  email: email.or(z.literal("")).optional(),
  phone: phone.or(z.literal("")).optional(),
  message: text(2, 5000),
};
const enrollment = {
  fullName: text(2),
  email,
  phone,
  address: text(2),
  qualification,
  preferredTime,
  guardianName: optionalText(),
  notes: optionalText(5000),
};

export const forms = {
  wdContact: z.object({ ...contact, subject: text(2) }).strict(),
  // The academy contact form has no subject field; the model needs one.
  caContact: z
    .object({ ...contact, subject: optionalText() })
    .strict()
    .transform((v) => ({ ...v, subject: v.subject || "General enquiry" })),
  wdEnrollment: z.object({ ...enrollment, course: devineersCourses }).strict(),
  caEnrollment: z.object({ ...enrollment, course: academyCourses }).strict(),
  wdQuote: z
    .object({
      fullName: text(2),
      email,
      phone,
      service: devineersCourses,
      budget: z.enum([
        "Less than Nrs 15,000",
        "Nrs 15,000 - Nrs 30,000",
        "Nrs 30,000 - Nrs 50,000",
        "Nrs 50,000+",
        "Not sure yet",
      ]),
      timeline: z.enum([
        "ASAP (urgent)",
        "1-2 weeks",
        "Within 1 month",
        "2-3 months",
        "Flexible / Not sure",
      ]),
      details: text(2, 5000),
    })
    .strict(),
  abroadContact: z
    .object({
      name: text(2),
      email,
      phone,
      location: text(2),
      age: z
        .string()
        .regex(/^\d{1,3}$/, "Please enter a valid age.")
        .refine((v) => Number(v) > 0 && Number(v) <= 120, "Please enter a valid age."),
      subject: optionalText(),
      message: text(2, 5000),
    })
    .strict()
    .transform((v) => ({ ...v, subject: v.subject || "Abroad Study Inquiry" })),
  abroadSeatBooking: z
    .object({
      fullName: text(2),
      email,
      phone,
      location: optionalText(),
      preferredBatch: z.enum(["Morning Batch", "Day Batch", "Evening Batch"]),
      course: text(2),
      type: z.enum(["language", "test-prep", "consultation"]),
      message: optionalText(5000),
    })
    .strict(),
  abroadApplication: z
    .object({
      fullName: text(2),
      email,
      phone,
      qualification: z.enum(["+2 / A levels", "Bachelors", "Masters", "Other"]),
      gpa: text(1, 50),
      completionYear: z.string().regex(/^20\d{2}$/, "Enter a year like 2024."),
      destination: z.enum([
        "UK",
        "USA",
        "Germany",
        "Hungary",
        "Ireland",
        "Australia",
        "New Zealand",
        "Malta",
        "Denmark",
      ]),
      intake: z.enum(["", "Feb", "July", "Nov", "Other"]).optional(),
      englishTest: z.enum(["Yes", "No"]),
      testType: z.enum(["", "IELTS", "PTE", "Duolingo"]).optional(),
      score: optionalText(50),
      agreeToContact: z.literal(true, "Please agree to be contacted."),
    })
    .strict()
    .superRefine((v, ctx) => {
      if (v.englishTest === "Yes" && !v.testType)
        ctx.addIssue({
          code: "custom",
          path: ["testType"],
          message: "Select your English test.",
        });
    }),
};

export const certificateCode = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9_-]{3,100}$/, "Enter a valid certificate ID.");

// ---------- Admin content ----------
const order = z.number().int().min(-10000).max(10000);
const objectId = z
  .string()
  .trim()
  .regex(/^[a-f\d]{24}$/i, "Select a valid item.");
export const content = {
  course: z
    .object({
      title: text(1),
      slug: z
        .string()
        .trim()
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes.")
        .max(120),
      category: text(1, 100),
      price: optionalText(100),
      duration: optionalText(100),
      certification: optionalText(200),
      overview: optionalText(10000),
      highlights: z.array(text(1, 300)).max(50).optional(),
      curriculum: z
        .array(z.object({ step: optionalText(50), title: text(1, 300) }).strict())
        .max(100)
        .optional(),
      image: url.optional(),
      rating: z.number().min(0).max(5).optional(),
      reviews: z.number().int().min(0).optional(),
      students: optionalText(20),
      status: status.optional(),
    })
    .strict(),
  news: z
    .object({
      title: text(1),
      description: text(1, 2000),
      content: optionalText(50000),
      tag: optionalText(50),
      image: url.optional(),
      date: date.optional(),
      status: status.optional(),
    })
    .strict(),
  testimonial: z
    .object({
      name: text(1),
      title: optionalText(),
      image: url.optional(),
      rating: z.number().int().min(1).max(5).optional(),
      text: text(1, 5000),
      status: status.optional(),
    })
    .strict(),
  download: z
    .object({
      name: text(1),
      description: optionalText(5000),
      image: url.optional(),
      link: url.refine((v) => v.length > 0, "Add a download link or upload a file."),
      status: status.optional(),
    })
    .strict(),
  teamGroup: z
    .object({
      name: text(1, 100),
      order: order.optional(),
      layout: z.enum(["spotlight", "grid"]).optional(),
      visible: z.boolean().optional(),
    })
    .strict(),
  teamRole: z
    .object({
      title: text(1, 120),
      group: objectId,
      rank: order.optional(),
    })
    .strict(),
  team: z
    .object({
      name: text(1),
      roleId: objectId,
      role: optionalText(),
      tier: optionalText(100),
      specialization: optionalText(),
      experience: optionalText(100),
      bio: optionalText(1500),
      skills: z.array(text(1, 50)).max(25).optional(),
      image: url.optional(),
      instagram: url.optional(),
      linkedin: url.optional(),
      github: url.optional(),
      website: url.optional(),
      email: email.or(z.literal("")).optional(),
      order: order.nullable().optional(),
      featured: z.boolean().optional(),
      status: status.optional(),
    })
    .strict(),
  service: z
    .object({
      title: text(1),
      description: optionalText(5000),
      icon: optionalText(50),
      order: order.optional(),
      status: status.optional(),
    })
    .strict(),
  portfolio: z
    .object({
      title: text(1),
      category: text(1, 100),
      image: url.optional(),
      description: optionalText(5000),
      client: optionalText(),
      tech: z.array(text(1, 50)).max(30).optional(),
      liveUrl: url.optional(),
      featured: z.boolean().optional(),
      order: order.optional(),
      status: status.optional(),
    })
    .strict(),
  student: z
    .object({
      name: text(1),
      dob: optionalText(30),
      symbolNo: optionalText(50),
      registrationNo: optionalText(50),
      program: optionalText(),
      imageUrl: url.optional(),
      verified: z.boolean().optional(),
    })
    .strict(),
  certificate: z
    .object({
      certificateCode: certificateCode.transform((v) => v.toUpperCase()),
      studentName: text(1),
      course: text(1),
      issueDate: optionalText(30),
      nepaliDate: text(1, 30),
      nepaliStartDate: optionalText(30),
      nepaliEndDate: optionalText(30),
      startDate: optionalText(30),
      endDate: optionalText(30),
      description: optionalText(5000),
      photoUrl: url.optional(),
      status: z.enum(["Verified", "Revoked"]).optional(),
    })
    .strict(),
};

export const adminAccount = z
  .object({
    name: text(1, 100),
    email,
    password: z.string().min(6, "Password must be at least 6 characters.").max(200).optional(),
    sections: z.array(z.enum(["ca", "abroad", "wd"])).min(1, "Choose at least one section."),
  })
  .strict();

// Turns zod errors into { field: message } for the website forms.
export function fieldErrors(error: z.ZodError) {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return errors;
}
