import { z } from "zod";
const text = (min = 1, max = 200) => z
    .string()
    .trim()
    .min(min, `Please enter at least ${min} characters.`)
    .max(max, "This value is too long.");
const email = z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(200);
const phone = z
    .string()
    .trim()
    .regex(/^\+?[\d ()-]{7,25}$/, "Please enter a valid phone number.")
    .refine((value) => value.replace(/\D/g, "").length >= 7, "Please enter a valid phone number.");
const base = { fullName: text(2), email, phone };
const options = [
    "Web Development",
    "UI/UX Design",
    "Graphic Design",
    "SEO Optimization",
    "Custom App Development",
    "E-Commerce Solutions",
];
export const schemas = {
    contact: z
        .object({
        ...base,
        email: email.or(z.literal("")).optional(),
        phone: phone.or(z.literal("")).optional(),
        subject: text(2),
        message: text(2, 5000),
    })
        .strict(),
    enrollment: z
        .object({
        ...base,
        address: text(2),
        qualification: z.enum([
            "Below SEE",
            "SEE / SLC",
            "+2 / Intermediate",
            "Bachelor's",
            "Master's",
            "Other",
        ]),
        course: z.enum(options),
        preferredTime: z.enum(["Morning", "Day", "Evening"]),
        guardian: text(0).optional(),
        notes: text(0, 5000).optional(),
    })
        .strict(),
    quote: z
        .object({
        ...base,
        service: z.enum(options),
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
};
export const extendedSchemas = {
    "academy-contact": schemas.contact
        .extend({ subject: text(0).optional() })
        .strict(),
    "academy-enrollment": schemas.enrollment
        .extend({
        course: z.enum([
            "Professional Computer Course",
            "Diploma In Computer Application",
            "Accounting Courses",
            "Database Management",
            "LokSewa Computer Course",
            "Special Office Reception",
        ]),
    })
        .strict(),
    "study-contact": z
        .object({
        ...base,
        location: text(2),
        age: z
            .string()
            .regex(/^\d{1,3}$/)
            .refine((v) => Number(v) > 0 && Number(v) <= 120),
        message: text(2, 5000),
    })
        .strict(),
    consultation: z
        .object({
        ...base,
        location: text(0).optional(),
        preferredTime: z.enum(["Morning Batch", "Day Batch", "Evening Batch"]),
    })
        .strict(),
    "study-eligibility": z
        .object({
        ...base,
        qualification: z.enum(["+2 / A levels", "Bachelors", "Masters", "Other"]),
        gpa: text(1, 50),
        completionYear: z.string().regex(/^20\d{2}$/),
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
        takenTest: z.enum(["Yes", "No"]),
        testType: z.enum(["", "IELTS", "PTE", "Duolingo"]).optional(),
        score: text(0, 50).optional(),
        consent: z.literal("on"),
    })
        .strict()
        .superRefine((v, ctx) => {
        if (v.takenTest === "Yes" && !v.testType)
            ctx.addIssue({
                code: "custom",
                path: ["testType"],
                message: "Select your English test.",
            });
    }),
    verification: z.object({ certificate: text(3, 100) }).strict(),
};
