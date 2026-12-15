// /api/admin/* : sign-in, page editor, media library, inbox, admin accounts
// and backup. Each admin only sees data for the section they signed in to.
import { Router, json, raw, type NextFunction, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import { z } from "zod";
import { hashPassword, type Auth } from "../lib/auth.js";
import type { Gate } from "../lib/gate.js";
import { logAction } from "../lib/notify.js";
import { cleanName, fileExtension, MAX_UPLOAD_BYTES, MEDIA_TYPES, type MediaStore } from "../lib/media.js";
import { adminAccount, safeUrl, text } from "../lib/validation.js";
import { Audit, CmsPage, Media, Meta } from "../models/cms.js";
import { Admin } from "../models/people.js";
import type { Section } from "../sections.js";
import { PUBLISHED, resources } from "./resources.js";

import { catalogue, type CataloguePage } from "../lib/catalogue.js";
export { catalogue };

// Devineers admins also edit the "group" landing page.
export const pageAllowed = (page: CataloguePage, section: Section) =>
  page.section === section || (page.section === "group" && section === "devineers");

const sectionSchema = z.enum(["academy", "study", "devineers"]);
const toFields = (list: { id: string; value: string }[] = []) =>
  Object.fromEntries(list.map((f) => [f.id, f.value]));

// One list of all form submissions for a section, in a shape the inbox can show.
export async function inbox(section: Section) {
  const defs = resources.filter((r) => r.section === section && r.type === "request");
  const lists = await Promise.all(
    defs.map(async (def) =>
      (await def.model.find().sort({ createdAt: -1 }).limit(1000).lean()).map((doc: any) => {
        const { _id, __v, createdAt, updatedAt, read, status, rejectedAt, ...fields } = doc;
        return {
          id: String(_id),
          resource: def.key,
          kind: def.label,
          createdAt: new Date(createdAt).toISOString(),
          status: def.studentModel ? status || "pending" : read ? "read" : "new",
          payload: Object.fromEntries(
            Object.entries(fields).map(([k, v]) => [
              k,
              v === true ? "Yes" : v === false ? "No" : String(v ?? ""),
            ]),
          ),
        };
      }),
    ),
  );
  return lists.flat().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function bumpRevision(expected: string | undefined) {
  const updated = await Meta.findOneAndUpdate(
    { _id: "cms", revision: Number(expected) },
    { $inc: { revision: 1 } },
    { returnDocument: "after" },
  );
  if (!updated)
    throw Object.assign(new Error("Content changed in another session. Reload before saving."), {
      status: 409,
    });
}

export function adminRouter(deps: {
  auth: Auth;
  gate: Gate;
  media: MediaStore;
  loginLimit: number;
}) {
  const { auth, gate } = deps;
  const router = Router();
  router.use((_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });

  router.get("/session", async (req, res) => {
    const section = sectionSchema.safeParse(req.query.section);
    const current = await gate.current(req, res);
    const session = current && (!section.success || current.section === section.data) ? current : null;
    res.json({
      configured: await auth.configured(section.success ? section.data : undefined),
      authenticated: !!session,
      ...(session
        ? { email: session.email, name: session.name, role: session.role, section: session.section, csrf: session.csrf }
        : {}),
    });
  });

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: deps.loginLimit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many sign-in attempts. Try again in 15 minutes." },
  });
  const login = z.object({ email: z.string().trim().email().max(200), section: sectionSchema });
  router.post("/login", loginLimiter, json({ limit: "4kb" }), async (req, res) => {
    const parsed = login
      .extend({ password: z.string().min(1).max(200) })
      .safeParse(req.body);
    if (!parsed.success)
      return void res.status(400).json({ message: "Enter your email and password." });
    const s = await auth.login(parsed.data.email, parsed.data.password, parsed.data.section);
    if (!s)
      return void res.status(401).json({ message: "Invalid email or password for this section." });
    res.set("Set-Cookie", auth.cookie(s.token, 8 * 60 * 60));
    res.json({
      email: s.email,
      name: s.name,
      role: s.role,
      section: s.section,
      csrf: s.csrf,
      authenticated: true,
    });
  });
  router.post("/request-otp", loginLimiter, json({ limit: "4kb" }), async (req, res) => {
    const parsed = login.safeParse(req.body);
    if (!parsed.success) return void res.status(400).json({ message: "Enter a valid admin email." });
    const sent = await auth.request(parsed.data.email, parsed.data.section);
    if (!sent) return void res.status(401).json({ message: "No admin found with this email for this section." });
    res.json({ sent: true, ...sent, expiresIn: 300 });
  });
  router.post("/verify-otp", loginLimiter, json({ limit: "4kb" }), async (req, res) => {
    const parsed = login.extend({ code: z.string().regex(/^\d{6}$/) }).safeParse(req.body);
    if (!parsed.success) return void res.status(400).json({ message: "Enter the 6-digit code." });
    const s = await auth.verify(parsed.data.email, parsed.data.section, parsed.data.code);
    if (!s)
      return void res.status(401).json({ message: "The code is invalid or expired. Request a new code." });
    res.set("Set-Cookie", auth.cookie(s.token, 8 * 60 * 60));
    res.json({ email: s.email, section: s.section, csrf: s.csrf, authenticated: true });
  });

  // Everything below needs a signed-in admin (and the CSRF header for changes).
  router.use(gate.requireAdmin());
  const session = (res: Response) => res.locals.admin as NonNullable<Awaited<ReturnType<Gate["current"]>>>;

  // Raw file upload: the body is the file itself, Content-Type is its type.
  router.post(
    "/media",
    raw({ type: [...MEDIA_TYPES], limit: MAX_UPLOAD_BYTES }),
    async (req, res) => {
      const type = req.get("content-type")?.split(";")[0];
      const ext = fileExtension(req.body as Buffer, type);
      if (!ext)
        return void res.status(400).json({ message: "Upload a valid JPG, PNG, WebP or PDF file (up to 8 MB)." });
      const admin = session(res);
      let name = "upload";
      try {
        name = cleanName(decodeURIComponent(req.get("x-file-name") || "upload"));
      } catch {
        // keep the default name when the header is not valid URI encoding
      }
      const bytes = req.body as Buffer;
      const stored = await deps.media.store(bytes, type!, ext, name, admin.section);
      const media = await Media.create({ ...stored, name, type, bytes: bytes.length, section: admin.section });
      await logAction(admin, "Uploaded " + name);
      res.status(201).json({ id: String(media._id), name, url: media.url, type, bytes: bytes.length });
    },
  );
  router.use(json({ limit: "512kb" }));

  router.get("/catalogue", (_req, res) =>
    res.json(catalogue.filter((p) => pageAllowed(p, session(res).section))),
  );

  router.get("/state", async (_req, res) => {
    const admin = session(res);
    const allowed = catalogue.filter((p) => pageAllowed(p, admin.section));
    const [meta, pages, media, audit, requests, counts] = await Promise.all([
      Meta.findById("cms").lean<{ revision: number }>(),
      CmsPage.find({ path: { $in: allowed.map((p) => p.path) } }).lean(),
      Media.find({ section: admin.section }).sort({ createdAt: -1 }).limit(500).lean(),
      Audit.find({ section: admin.section }).sort({ at: -1 }).limit(200).lean(),
      inbox(admin.section),
      Promise.all(
        resources
          .filter((r) => r.section === admin.section && r.type === "content")
          .map((r) => r.model.countDocuments(PUBLISHED)),
      ),
    ]);
    res.json({
      revision: meta?.revision || 0,
      role: admin.role,
      pages: Object.fromEntries(
        pages.map((p: any) => [p.path, { title: p.title || undefined, fields: toFields(p.fields) }]),
      ),
      pagesCatalogue: allowed.map(({ fields, ...page }) => ({ ...page, fieldCount: fields.length })),
      media: media.map((m: any) => ({ id: String(m._id), name: m.name, url: m.url, type: m.type, bytes: m.bytes })),
      audit: audit.map((a: any) => ({ at: a.at, action: a.action, email: a.email })),
      requests,
      published: counts.reduce((n, c) => n + c, 0),
    });
  });

  router.put("/page", async (req, res) => {
    const parsed = z
      .object({ path: text(1, 500), title: z.string().max(200).optional(), fields: z.record(z.string(), z.string().max(10000)) })
      .strict()
      .safeParse(req.body);
    if (!parsed.success) return void res.status(400).json({ message: "Invalid page content." });
    const admin = session(res);
    const page = catalogue.find((p) => p.path === parsed.data.path);
    if (!page || !pageAllowed(page, admin.section)) return void res.status(404).json({ message: "Page not found." });
    for (const [id, value] of Object.entries(parsed.data.fields)) {
      const field = page.fields.find((f) => f.id === id);
      if (
        !field ||
        (["href", "src", "backgroundImage"].includes(field.attribute) && !safeUrl(value)) ||
        (["src", "backgroundImage"].includes(field.attribute) && /^(mailto:|tel:)/i.test(value))
      )
        return void res.status(400).json({ message: "One of the page fields or links is invalid." });
    }
    await bumpRevision(req.get("if-match"));
    await CmsPage.findOneAndUpdate(
      { path: page.path },
      {
        path: page.path,
        title: parsed.data.title || "",
        fields: Object.entries(parsed.data.fields).map(([id, value]) => ({ id, value })),
      },
      { upsert: true },
    );
    await logAction(admin, "Updated " + page.path);
    res.json({ success: true });
  });

  router.delete("/page", async (req, res) => {
    const admin = session(res);
    const page = catalogue.find((p) => p.path === req.body?.path);
    if (!page || !pageAllowed(page, admin.section)) return void res.status(404).json({ message: "Page not found." });
    await bumpRevision(req.get("if-match"));
    await CmsPage.deleteOne({ path: page.path });
    await logAction(admin, "Restored original " + page.path);
    res.json({ success: true });
  });

  // ----- Admin accounts (super admin only) -----
  const superAdmin = gate.requireAdmin(undefined, true);
  const view = (a: any) => ({ id: String(a._id), name: a.name, email: a.email, role: a.role, sections: a.sections });
  router.get("/admins", superAdmin, async (_req, res) => {
    res.json((await Admin.find().sort({ createdAt: -1 }).lean()).map(view));
  });
  router.post("/admins", superAdmin, async (req, res) => {
    const parsed = adminAccount.safeParse(req.body);
    if (!parsed.success) return void res.status(400).json({ message: parsed.error.issues[0].message });
    if (await Admin.exists({ email: parsed.data.email.toLowerCase() }))
      return void res.status(409).json({ message: "An admin with this email already exists." });
    const { password, ...rest } = parsed.data;
    const created = await Admin.create({
      ...rest,
      ...(password ? { password: hashPassword(password) } : {}),
      sections: [...new Set(rest.sections)],
      role: "admin",
    });
    await logAction(session(res), "Added admin " + created.email);
    res.status(201).json(view(created));
  });
  router.put("/admins/:id", superAdmin, async (req, res) => {
    const parsed = adminAccount.omit({ email: true }).safeParse(req.body);
    if (!parsed.success) return void res.status(400).json({ message: parsed.error.issues[0].message });
    if (!mongoose.isValidObjectId(req.params.id)) return void res.status(404).json({ message: "Admin not found." });
    const target = await Admin.findById(req.params.id);
    if (!target) return void res.status(404).json({ message: "Admin not found." });
    if (target.role === "super-admin" && parsed.data.sections.length < 3)
      return void res.status(400).json({ message: "A super admin keeps access to all three sections." });
    target.name = parsed.data.name;
    target.sections = [...new Set(parsed.data.sections)];
    if (parsed.data.password) target.password = hashPassword(parsed.data.password);
    await target.save();
    await logAction(session(res), "Updated admin " + target.email);
    res.json(view(target));
  });
  router.delete("/admins/:id", superAdmin, async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) return void res.status(404).json({ message: "Admin not found." });
    const target = await Admin.findById(req.params.id);
    if (!target) return void res.status(404).json({ message: "Admin not found." });
    if (target.role === "super-admin") return void res.status(403).json({ message: "A super admin cannot be removed." });
    await target.deleteOne();
    await logAction(session(res), "Removed admin " + target.email);
    res.json({ message: "Admin removed." });
  });

  router.get("/backup", async (_req, res) => {
    const admin = session(res);
    const data = Object.fromEntries(
      await Promise.all(
        resources
          .filter((r) => r.section === admin.section)
          .map(async (r) => [r.key, await r.model.find().lean()] as const),
      ),
    );
    const allowed = catalogue.filter((p) => pageAllowed(p, admin.section)).map((p) => p.path);
    res.attachment(`pocomat-${admin.section}-backup.json`);
    res.json({
      createdAt: new Date().toISOString(),
      section: admin.section,
      pages: await CmsPage.find({ path: { $in: allowed } }).lean(),
      media: await Media.find({ section: admin.section }).lean(),
      audit: await Audit.find({ section: admin.section }).lean(),
      data,
    });
  });

  router.post("/logout", async (req, res) => {
    await auth.logout(req.get("cookie"));
    res.set("Set-Cookie", auth.cookie("", 0));
    res.json({ success: true });
  });

  router.use((error: Error & { status?: number }, _req: Request, res: Response, next: NextFunction) => {
    if (error.status && error.status < 600) return void res.status(error.status).json({ message: error.message });
    next(error);
  });
  return router;
}

