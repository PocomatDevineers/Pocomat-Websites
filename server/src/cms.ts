import {
  Router,
  json,
  raw,
  static as serveStatic,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createAuth, type Section, type DeliverOtp } from "./auth.js";
import { jsonStore } from "./json-store.js";
import type { createStore } from "./store.js";
export interface Field {
  selector: string;
  id: string;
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
  fields: Field[];
}
export interface Item {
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
export interface Cms {
  revision: number;
  pages: Record<string, { title?: string; fields: Record<string, string> }>;
  collections: Record<string, { managed: boolean; items: Item[] }>;
  certificates: Certificate[];
  certificatesInitialized: boolean;
  media: {
    id: string;
    name: string;
    url: string;
    type: string;
    bytes: number;
  }[];
  audit: { at: string; action: string; email: string; section?: Section }[];
}
const safeUrl = (value: string) =>
  !value ||
  (/^\/(?!\/)/.test(value) && !/[\\\s<>"']/.test(value)) ||
  /^https?:\/\/[^\s<>"']+$/i.test(value) ||
  /^(mailto:|tel:)[^\s<>"']+$/i.test(value);
const text = z.string().trim().min(1).max(500),
  url = z
    .string()
    .max(2000)
    .refine(safeUrl, "Use a local path or an http(s) link.");
const itemSchema = z
  .object({
    title: text,
    description: z.string().max(10000).optional(),
    image: url.optional(),
    url: url.optional(),
    category: z.string().max(100).optional(),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional()
      .or(z.literal("")),
    status: z.enum(["draft", "published", "archived"]),
  })
  .strict();
const certSchema = z
  .object({
    certificateNumber: z
      .string()
      .trim()
      .min(3)
      .max(100)
      .regex(/^[a-zA-Z0-9_-]+$/),
    studentName: text,
    course: text,
    issuedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    active: z.boolean(),
  })
  .strict();
export function createCms(options: {
  root: string;
  file: string;
  authFile: string;
  mediaDir: string;
  store: ReturnType<typeof createStore>;
  secureCookies?: boolean;
  loginLimit?: number;
  deliverOtp?: DeliverOtp;
}) {
  const catalogue = JSON.parse(
    requireFile(path.join(options.root, "server/content/catalogue.json")),
  ) as Page[];
  const seed = JSON.parse(
    requireFile(path.join(options.root, "server/content/seed.json")),
  ) as Cms;
  const db = jsonStore<Cms>(options.file, () => structuredClone(seed));
  const auth = createAuth(
    options.authFile,
    options.secureCookies,
    options.deliverOtp,
  );
  const router = Router();
  router.use((_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });
  const sectionSchema = z.enum(["academy", "study", "devineers"]);
  router.get("/session", async (req, res) => {
    const section = sectionSchema.safeParse(req.query.section);
    const current = await auth.session(req.get("cookie"));
    const session =
      current && (!section.success || current.section === section.data)
        ? current
        : null;
    res.json({
      configured: await auth.configured(
        section.success ? section.data : undefined,
      ),
      authenticated: !!session,
      ...(session
        ? { email: session.email, section: session.section, csrf: session.csrf }
        : {}),
    });
  });
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: options.loginLimit ?? 12,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many sign-in attempts. Try again in 15 minutes." },
  });
  const loginSchema = z.object({
    email: z.string().email().max(200),
    section: sectionSchema,
  });
  router.post(
    "/request-otp",
    loginLimiter,
    json({ limit: "4kb" }),
    async (req, res) => {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ message: "Enter a valid admin email." });
        return;
      }
      const sent = await auth.request(parsed.data.email, parsed.data.section);
      if (!sent) {
        res.status(401).json({ message: "No admin found with this email" });
        return;
      }
      res.json({ sent: true, ...sent, expiresIn: 300 });
    },
  );
  router.post(
    "/verify-otp",
    loginLimiter,
    json({ limit: "4kb" }),
    async (req, res) => {
      const parsed = loginSchema
        .extend({ code: z.string().regex(/^\d{6}$/) })
        .safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ message: "Enter the 6-digit code." });
        return;
      }
      const s = await auth.verify(
        parsed.data.email,
        parsed.data.section,
        parsed.data.code,
      );
      if (!s) {
        res
          .status(401)
          .json({
            message: "The code is invalid or expired. Request a new code.",
          });
        return;
      }
      res.set("Set-Cookie", auth.cookie(s.token, 8 * 60 * 60));
      res.json({
        email: s.email,
        section: s.section,
        csrf: s.csrf,
        authenticated: true,
      });
    },
  );
  router.use(async (req, res, next) => {
    const session = await auth.session(req.get("cookie"));
    if (!session) {
      if (req.method === "GET" && req.path === "/requests")
        return next("router");
      res.status(401).json({ message: "Sign in to continue." });
      return;
    }
    res.locals.admin = session;
    if (
      !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
      req.get("x-csrf-token") !== session.csrf
    ) {
      res
        .status(403)
        .json({
          message: "Session verification failed. Refresh and try again.",
        });
      return;
    }
    next();
  });
  router.post(
    "/media",
    raw({
      type: ["image/png", "image/jpeg", "image/webp", "application/pdf"],
      limit: "8mb",
    }),
    async (req, res) => {
      const bytes = req.body as Buffer;
      const type = req.get("content-type")?.split(";")[0];
      const valid =
        Buffer.isBuffer(bytes) &&
        bytes.length > 12 &&
        ((type === "image/png" &&
          bytes
            .subarray(0, 8)
            .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) ||
          (type === "image/jpeg" &&
            bytes[0] === 255 &&
            bytes[1] === 216 &&
            bytes[2] === 255) ||
          (type === "image/webp" &&
            bytes.toString("ascii", 0, 4) === "RIFF" &&
            bytes.toString("ascii", 8, 12) === "WEBP") ||
          (type === "application/pdf" &&
            bytes.toString("ascii", 0, 5) === "%PDF-"));
      if (!valid) {
        res
          .status(400)
          .json({
            message: "Upload a valid JPG, PNG, WebP or PDF file (up to 8 MB).",
          });
        return;
      }
      const ext =
        type === "application/pdf"
          ? ".pdf"
          : type === "image/png"
            ? ".png"
            : type === "image/webp"
              ? ".webp"
              : ".jpg";
      const id = randomUUID(),
        name = decodeURIComponent(req.get("x-file-name") || "upload")
          .replace(/[^a-zA-Z0-9_. -]/g, "")
          .slice(0, 120);
      await mkdir(options.mediaDir, { recursive: true });
      await writeFile(path.join(options.mediaDir, id + ext), bytes, {
        mode: 0o600,
      });
      const media = {
        id,
        name,
        section: res.locals.admin.section,
        url: "/uploads/" + id + ext,
        type: type!,
        bytes: bytes.length,
      };
      await db.update((state) => {
        state.media.unshift(media);
        audit(state, res, "Uploaded " + name);
      });
      res.status(201).json(media);
    },
  );
  router.use(json({ limit: "512kb" }));
  const mutate = async (
    req: Request,
    res: Response,
    action: string,
    fn: (state: Cms) => unknown,
  ) => {
    const result = await db.update((state) => {
      if (req.get("if-match") !== String(state.revision))
        throw Object.assign(
          new Error(
            "Content changed in another session. Reload before saving.",
          ),
          { status: 409 },
        );
      const result = fn(state);
      audit(state, res, action);
      return { result, revision: state.revision };
    });
    res.json(result);
  };
  function audit(state: Cms, res: Response, action: string) {
    state.revision++;
    state.audit.unshift({
      at: new Date().toISOString(),
      email: res.locals.admin.email,
      section: res.locals.admin.section,
      action,
    });
    state.audit = state.audit.slice(0, 200);
  }
  const allowedPage = (page: Page, res: Response) =>
    page.section === res.locals.admin.section ||
    (page.section === "group" && res.locals.admin.section === "devineers");
  const requestSection = (kind: string) =>
    kind.startsWith("academy-")
      ? "academy"
      : kind.startsWith("study-") || kind === "consultation"
        ? "study"
        : "devineers";
  const scoped = async (res: Response) => {
    const state = await db.get(),
      section = res.locals.admin.section;
    return {
      ...state,
      pages: Object.fromEntries(
        Object.entries(state.pages).filter(([p]) =>
          catalogue.some((c) => c.path === p && allowedPage(c, res)),
        ),
      ),
      collections: Object.fromEntries(
        Object.entries(state.collections).filter(([key]) =>
          key.startsWith(section + ":"),
        ),
      ),
      certificates: section === "academy" ? state.certificates : [],
      media: state.media.filter(
        (m) => (m as typeof m & { section?: string }).section === section,
      ),
      audit: state.audit.filter((a) => a.section === section),
      requests: (await options.store.list()).filter(
        (r) => requestSection(r.kind) === section,
      ),
      pagesCatalogue: catalogue
        .filter((p) => allowedPage(p, res))
        .map(({ fields, ...page }) => ({ ...page, fieldCount: fields.length })),
    };
  };
  router.get("/state", async (_req, res) => res.json(await scoped(res)));
  router.get("/catalogue", (_req, res) =>
    res.json(catalogue.filter((p) => allowedPage(p, res))),
  );
  router.put("/page", async (req, res) => {
    const parsed = z
      .object({
        path: text,
        title: z.string().max(200).optional(),
        fields: z.record(z.string(), z.string().max(10000)),
      })
      .strict()
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Invalid page content." });
      return;
    }
    const page = catalogue.find((p) => p.path === parsed.data.path);
    if (!page || !allowedPage(page, res)) {
      res.status(404).json({ message: "Page not found." });
      return;
    }
    for (const [id, value] of Object.entries(parsed.data.fields)) {
      const field = page.fields.find((f) => f.id === id);
      if (
        !field ||
        (["href", "src", "backgroundImage"].includes(field.attribute) &&
          !safeUrl(value)) ||
        (["src", "backgroundImage"].includes(field.attribute) &&
          /^(mailto:|tel:)/i.test(value))
      ) {
        res
          .status(400)
          .json({ message: "One of the page fields or links is invalid." });
        return;
      }
    }
    await mutate(req, res, "Updated " + page.path, (state) => {
      state.pages[page.path] = {
        title: parsed.data.title,
        fields: parsed.data.fields,
      };
    });
  });
  router.delete("/page", async (req, res) => {
    const page = catalogue.find((p) => p.path === req.body?.path);
    if (!page || !allowedPage(page, res)) {
      res.status(404).json({ message: "Page not found." });
      return;
    }
    await mutate(req, res, "Restored original " + page.path, (state) => {
      delete state.pages[page.path];
    });
  });
  router.put("/collection/:section/:kind/:id", async (req, res) => {
    const key = req.params.section + ":" + req.params.kind,
      parsed = itemSchema.safeParse(req.body);
    if (
      req.params.section !== res.locals.admin.section ||
      !seed.collections[key] ||
      !parsed.success
    ) {
      res.status(400).json({ message: "Check the entry fields and links." });
      return;
    }
    await mutate(req, res, "Saved " + key, (state) => {
      const collection = state.collections[key];
      collection.managed = true;
      const id = req.params.id === "new" ? randomUUID() : String(req.params.id);
      const index = collection.items.findIndex((item) => item.id === id);
      const item = { ...parsed.data, id };
      if (index < 0) collection.items.unshift(item);
      else collection.items[index] = item;
      return item;
    });
  });
  router.post("/collection/:section/:kind/restore", async (req, res) => {
    const key = req.params.section + ":" + req.params.kind;
    if (
      req.params.section !== res.locals.admin.section ||
      !seed.collections[key]
    ) {
      res.status(400).json({ message: "Collection not found." });
      return;
    }
    await mutate(req, res, "Restored original " + key, (state) => {
      state.collections[key].managed = false;
    });
  });
  router.put("/certificate/:id", async (req, res) => {
    if (res.locals.admin.section !== "academy") {
      res
        .status(403)
        .json({
          message: "Certificate management belongs to Computer Academy.",
        });
      return;
    }
    const parsed = certSchema.safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({
          message: "Check the certificate number, name, course and issue date.",
        });
      return;
    }
    await mutate(req, res, "Saved certificate", (state) => {
      const id = req.params.id === "new" ? randomUUID() : String(req.params.id),
        data = {
          ...parsed.data,
          certificateNumber: parsed.data.certificateNumber.toUpperCase(),
          id,
        };
      if (
        state.certificates.some(
          (c) => c.id !== id && c.certificateNumber === data.certificateNumber,
        )
      )
        throw Object.assign(
          new Error("This certificate number already exists."),
          { status: 409 },
        );
      const index = state.certificates.findIndex((c) => c.id === id);
      if (index < 0) state.certificates.unshift(data);
      else state.certificates[index] = data;
      state.certificatesInitialized = true;
      return data;
    });
  });
  router.get("/requests", async (_req, res) =>
    res.json({
      requests: (await options.store.list()).filter(
        (r) => requestSection(r.kind) === res.locals.admin.section,
      ),
    }),
  );
  router.patch("/requests/:id", async (req, res) => {
    const parsed = z
      .object({
        status: z.enum(["new", "in-progress", "resolved", "archived"]),
        notes: z.string().max(5000),
      })
      .strict()
      .safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Invalid request status or notes." });
      return;
    }
    const existing = (await options.store.list()).find(
      (r) => r.id === req.params.id,
    );
    if (
      !existing ||
      requestSection(existing.kind) !== res.locals.admin.section
    ) {
      res.status(404).json({ message: "Request not found." });
      return;
    }
    const record = await options.store.update(
      String(req.params.id),
      parsed.data,
    );
    if (!record) {
      res.status(404).json({ message: "Request not found." });
      return;
    }
    res.json(record);
  });
  router.get("/backup", async (_req, res) => {
    res.attachment("pocomat-admin-backup.json");
    res.json({
      createdAt: new Date().toISOString(),
      content: await scoped(res),
    });
  });
  router.post("/logout", (req, res) => {
    auth.logout(req.get("cookie"));
    res.set("Set-Cookie", auth.cookie("", 0));
    res.json({ success: true });
  });
  router.use(
    (
      err: Error & { status?: number },
      _req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      if (err.status && err.status < 600) {
        res.status(err.status).json({ message: err.message });
        return;
      }
      next(err);
    },
  );
  return {
    router,
    db,
    catalogue,
    uploads: serveStatic(options.mediaDir, {
      index: false,
      dotfiles: "deny",
      setHeaders(res, file) {
        if (file.endsWith(".pdf"))
          res.setHeader("Content-Disposition", "attachment");
      },
    }),
    async publicContent() {
      const state = await db.get();
      return {
        revision: state.revision,
        pages: Object.fromEntries(
          Object.entries(state.pages).map(([key, value]) => [
            key,
            {
              ...value,
              targets: Object.fromEntries(
                (catalogue.find((p) => p.path === key)?.fields || [])
                  .filter((f) => Object.hasOwn(value.fields, f.id))
                  .map((f) => [
                    f.id,
                    { selector: f.selector, attribute: f.attribute },
                  ]),
              ),
            },
          ]),
        ),
        collections: Object.fromEntries(
          Object.entries(state.collections)
            .filter(([, c]) => c.managed)
            .map(([key, c]) => [
              key,
              {
                managed: true,
                items: c.items.filter((i) => i.status === "published"),
              },
            ]),
        ),
      };
    },
  };
}
import { readFileSync } from "node:fs";
const requireFile = (file: string) => readFileSync(file, "utf8");
