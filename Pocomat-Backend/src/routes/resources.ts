// Every endpoint from the old API (/api/ca-courses, /api/wd-news, ...).
// Each resource is listed once in `resources`, and one router builder handles
// all of them, so the same rules apply everywhere.
//
// Three kinds of resource:
//  content - public can read published items; admins create, edit and delete.
//  request - public can submit (form); only admins read, mark read and delete.
//  private - admins only (students, certificates). Exception: public
//            certificate verification by code.
import { Router, json, type Request, type Response, type NextFunction } from "express";
import { readFileSync } from "node:fs";
import path from "node:path";
import mongoose, { type Model } from "mongoose";
import type { RequestHandler } from "express";
import { z } from "zod";
import * as C from "../models/content.js";
import * as R from "../models/requests.js";
import * as P from "../models/people.js";
import type { Section } from "../sections.js";
import { certificateCode, content, fieldErrors, forms } from "../lib/validation.js";
import type { Gate } from "../lib/gate.js";
import { logAction, type Notify, type Receipt } from "../lib/notify.js";
import { releaseFiles, textValues } from "../lib/cleanup.js";
import type { MediaStore } from "../lib/media.js";
import { root } from "../config.js";
import { CmsPage } from "../models/cms.js";
import { catalogue } from "../lib/catalogue.js";
import { migrateTeam } from "../scripts/migrate-team.js";

export interface ResourceDef {
  key: string;
  label: string;
  section: Section;
  model: Model<any>;
  type: "content" | "request" | "private";
  schema?: z.ZodObject<any>;
  form?: z.ZodType<Record<string, unknown>>;
  sort: Record<string, 1 | -1>;
  filters?: string[];
  titleField: string;
  studentModel?: Model<any>;
}

const newest = { createdAt: -1 } as const;
const ordered = { order: 1, createdAt: -1 } as const;

const manualOrder = (value: unknown): number | undefined =>
  typeof value === "number" && value !== 0 ? value : undefined;
export const resources: ResourceDef[] = [
  // ----- content -----
  { key: "ca-courses", label: "Course", section: "academy", model: C.CACourse, type: "content", schema: content.course, sort: newest, titleField: "title" },
  { key: "wd-courses", label: "Course", section: "devineers", model: C.WDCourse, type: "content", schema: content.course, sort: newest, titleField: "title" },
  { key: "ca-news", label: "News", section: "academy", model: C.CANews, type: "content", schema: content.news, sort: { date: -1 }, titleField: "title" },
  { key: "wd-news", label: "News", section: "devineers", model: C.WDNews, type: "content", schema: content.news, sort: { date: -1 }, titleField: "title" },
  { key: "abroad-news", label: "News", section: "study", model: C.AbroadNews, type: "content", schema: content.news, sort: { date: -1 }, titleField: "title" },
  { key: "ca-testimonials", label: "Testimonial", section: "academy", model: C.CATestimonial, type: "content", schema: content.testimonial, sort: newest, titleField: "name" },
  { key: "wd-testimonials", label: "Testimonial", section: "devineers", model: C.WDTestimonial, type: "content", schema: content.testimonial, sort: newest, titleField: "name" },
  { key: "abroad-testimonials", label: "Testimonial", section: "study", model: C.AbroadTestimonial, type: "content", schema: content.testimonial, sort: newest, titleField: "name" },
  { key: "ca-downloads", label: "Download", section: "academy", model: C.CADownload, type: "content", schema: content.download, sort: newest, titleField: "name" },
  { key: "wd-downloads", label: "Download", section: "devineers", model: C.WDDownload, type: "content", schema: content.download, sort: newest, titleField: "name" },
  { key: "abroad-downloads", label: "Download", section: "study", model: C.AbroadDownload, type: "content", schema: content.download, sort: newest, titleField: "name" },
  { key: "wd-team-groups", label: "Team group", section: "devineers", model: C.TeamGroup, type: "private", schema: content.teamGroup, sort: { order: 1, createdAt: 1 }, titleField: "name" },
  { key: "wd-team-roles", label: "Team role", section: "devineers", model: C.TeamRole, type: "private", schema: content.teamRole, sort: { rank: 1, createdAt: 1 }, titleField: "title" },
  { key: "wd-team", label: "Team member", section: "devineers", model: C.WDTeamMember, type: "content", schema: content.team, sort: ordered, titleField: "name" },
  { key: "wd-services", label: "Service", section: "devineers", model: C.WDService, type: "content", schema: content.service, sort: ordered, titleField: "title" },
  { key: "wd-portfolio", label: "Portfolio item", section: "devineers", model: C.WDPortfolio, type: "content", schema: content.portfolio, sort: { featured: -1, order: 1, createdAt: -1 }, titleField: "title" },
  // ----- form submissions -----
  { key: "ca-enrollments", label: "Enrollment", section: "academy", model: R.CAEnrollment, type: "request", form: forms.caEnrollment, sort: newest, filters: ["course", "status"], titleField: "fullName", studentModel: P.CAStudent },
  { key: "wd-enrollments", label: "Enrollment", section: "devineers", model: R.WDEnrollment, type: "request", form: forms.wdEnrollment, sort: newest, filters: ["course", "status"], titleField: "fullName", studentModel: P.WDStudent },
  { key: "ca-contacts", label: "Contact message", section: "academy", model: R.CAContact, type: "request", form: forms.caContact, sort: newest, titleField: "name" },
  { key: "wd-contacts", label: "Contact message", section: "devineers", model: R.WDContact, type: "request", form: forms.wdContact, sort: newest, titleField: "name" },
  { key: "wd-quotes", label: "Quote request", section: "devineers", model: R.WDQuote, type: "request", form: forms.wdQuote, sort: newest, titleField: "fullName" },
  { key: "abroad-contacts", label: "Contact message", section: "study", model: R.AbroadContact, type: "request", form: forms.abroadContact, sort: newest, titleField: "name" },
  { key: "abroad-applications", label: "Eligibility application", section: "study", model: R.AbroadApplication, type: "request", form: forms.abroadApplication, sort: newest, titleField: "fullName" },
  { key: "abroad-seat-bookings", label: "Seat booking", section: "study", model: R.AbroadSeatBooking, type: "request", form: forms.abroadSeatBooking, sort: newest, filters: ["type", "course"], titleField: "fullName" },
  // ----- admin only -----
  { key: "ca-students", label: "Student", section: "academy", model: P.CAStudent, type: "private", schema: content.student, sort: newest, titleField: "name" },
  { key: "wd-students", label: "Student", section: "devineers", model: P.WDStudent, type: "private", schema: content.student, sort: newest, titleField: "name" },
  { key: "ca-certificates", label: "Certificate", section: "academy", model: P.CACertificate, type: "private", schema: content.certificate, sort: newest, titleField: "certificateCode" },
];

// The team members built into the website design (same list as the website's fallback).
const ORIGINAL_TEAM = JSON.parse(
  readFileSync(path.join(root, "content/team.json"), "utf8"),
) as unknown[];

// Team cards on the designed page, as the page editor addresses them:
// card number, then which part (photo, name, role or specialization).
const TEAM_CARD =
  /^section:nth-child\(1\)>div:nth-child\(3\)>div:nth-child\(2\)>div:nth-child\((\d+)\)>div:nth-child\(1\)>(.+)$/;
const TEAM_PART: Record<string, string> = {
  "div:nth-child(2)>div:nth-child(1)>img:nth-child(1)|src": "image",
  "h3:nth-child(3)|text": "name",
  "div:nth-child(4)>p:nth-child(2)|text": "role",
  "div:nth-child(5)>p:nth-child(1)|text": "specialization",
};
// The original members, with any change already made to them in the page editor.
async function originalTeamWithEdits() {
  const members = (ORIGINAL_TEAM as Record<string, unknown>[]).map((m) => ({ ...m }));
  const page = catalogue.find((p) => p.path === "/pocomatdevineers-team");
  const saved = await CmsPage.findOne({ path: "/pocomatdevineers-team" }).lean<{ fields: { id: string; value: string }[] }>();
  for (const { id, value } of saved?.fields || []) {
    const field = page?.fields.find((f) => f.id === id);
    const match = field && TEAM_CARD.exec(field.selector);
    const key = match && TEAM_PART[match[2] + "|" + field.attribute];
    const member = match && members[Number(match[1]) - 1];
    if (key && member && value.trim()) member[key] = value.trim();
  }
  return members;
}

// Old documents have no status field, so "not draft and not archived" counts as published.
export const PUBLISHED = { status: { $nin: ["draft", "archived"] } };

const badRequest = (res: Response, error: z.ZodError) => {
  const errors = fieldErrors(error);
  const [field, text] = Object.entries(errors)[0] || ["form", "Invalid data."];
  res.status(400).json({ message: `Please check the form fields (${field}: ${text})`, errors });
};

export function resourceRouter(
  def: ResourceDef,
  deps: { gate: Gate; notify: Notify; receipt: Receipt; formLimiter: RequestHandler; media: MediaStore },
) {
  const router = Router();
  const { gate } = deps;
  const admin = gate.requireAdmin(def.section);
  router.use(json({ limit: "256kb" }));
  const byId = (id: string) =>
    mongoose.isValidObjectId(id) ? def.model.findById(id) : Promise.resolve(null);
  const notFound = (res: Response) =>
    res.status(404).json({ message: `${def.label} not found.` });

  // Public certificate check: GET /api/ca-certificates/verify/:code
  if (def.key === "ca-certificates")
    router.get("/verify/:code", deps.formLimiter, async (req, res) => {
      res.set("Cache-Control", "no-store");
      const code = certificateCode.safeParse(req.params.code);
      if (!code.success) {
        res.status(400).json({ message: "Enter a valid certificate ID." });
        return;
      }
      const found = await def.model
        .findOne({ certificateCode: code.data.toUpperCase() })
        .select("-_id -__v -createdAt -updatedAt")
        .lean<Record<string, unknown>>();
      if (!found) {
        res.status(404).json({
          verified: false,
          message:
            "No matching certificate was found. Please check the certificate number or contact the academy.",
        });
        return;
      }
      const verified = found.status !== "Revoked";
      res.json({
        verified,
        certificate: found,
        message: verified
          ? `Certificate verified: ${found.studentName} - ${found.course}`
          : "This certificate has been revoked. Please contact the academy.",
      });
    });

  // List: public content shows published items only; ?all=true (admins) shows everything.
  router.get("/", async (req, res) => {
    const everything = def.type !== "content" || req.query.all === "true";
    if (everything && !(await gate.check(req, res, def.section))) return;
    if (def.key === "wd-team-roles") {
      const [groups, roles] = await Promise.all([
        C.TeamGroup.find().sort({ order: 1, createdAt: 1 }).lean<any[]>(),
        C.TeamRole.find().sort({ rank: 1, createdAt: 1 }).lean<any[]>(),
      ]);
      const groupMap = new Map(groups.map((g) => [String(g._id), g]));
      const groupRank = new Map(groups.map((g, i) => [String(g._id), i]));
      const enriched = roles
        .map((r) => {
          const g = groupMap.get(String(r.group));
          return {
            ...r,
            groupInfo: g ? { _id: String(g._id), name: g.name, order: g.order, layout: g.layout } : null,
          };
        })
        .sort((a, b) => {
          const ga = groupRank.get(String(a.group)) ?? Number.MAX_SAFE_INTEGER;
          const gb = groupRank.get(String(b.group)) ?? Number.MAX_SAFE_INTEGER;
          if (ga !== gb) return ga - gb;
          if (a.rank !== b.rank) return (a.rank ?? 0) - (b.rank ?? 0);
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        });
      res.set("Cache-Control", "no-store");
      return void res.json(enriched);
    }
    if (def.key === "wd-team") {
      if (everything) {
        const [groups, roles, members] = await Promise.all([
          C.TeamGroup.find().sort({ order: 1, createdAt: 1 }).lean<any[]>(),
          C.TeamRole.find().sort({ rank: 1, createdAt: 1 }).lean<any[]>(),
          C.WDTeamMember.find().lean<any[]>(),
        ]);
        const groupMap = new Map(groups.map((g) => [String(g._id), g]));
        const roleMap = new Map(roles.map((r) => [String(r._id), r]));
        const enriched = members
          .map((m) => {
            const roleDoc = m.roleId ? roleMap.get(String(m.roleId)) : undefined;
            const groupDoc = roleDoc ? groupMap.get(String(roleDoc.group)) : undefined;
            return {
              ...m,
              roleInfo:
                roleDoc && groupDoc
                  ? {
                      _id: String(roleDoc._id),
                      title: roleDoc.title,
                      rank: roleDoc.rank,
                      groupId: String(groupDoc._id),
                      groupName: groupDoc.name,
                      groupOrder: groupDoc.order ?? Number.MAX_SAFE_INTEGER,
                    }
                  : null,
            };
          })
          .sort((a, b) => {
            const ga = a.roleInfo?.groupOrder ?? Number.MAX_SAFE_INTEGER;
            const gb = b.roleInfo?.groupOrder ?? Number.MAX_SAFE_INTEGER;
            if (ga !== gb) return ga - gb;
            const oa = manualOrder(a.order) ?? Number.MAX_SAFE_INTEGER;
            const ob = manualOrder(b.order) ?? Number.MAX_SAFE_INTEGER;
            if (oa !== ob) return oa - ob;
            const ra = a.roleInfo?.rank ?? Number.MAX_SAFE_INTEGER;
            const rb = b.roleInfo?.rank ?? Number.MAX_SAFE_INTEGER;
            if (ra !== rb) return ra - rb;
            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          });
        res.set("Cache-Control", "no-store");
        return void res.json(enriched);
      }

      // Public response: published members grouped by visible TeamGroup, omitting empty groups.
      const visibleGroups = await C.TeamGroup.find({ visible: true })
        .sort({ order: 1, createdAt: 1 })
        .lean<any[]>();
      if (!visibleGroups.length) return void res.json({ groups: [] });
      const groupIds = visibleGroups.map((g) => g._id);
      const roles = await C.TeamRole.find({ group: { $in: groupIds } }).lean<any[]>();
      if (!roles.length) return void res.json({ groups: [] });
      const roleMap = new Map(roles.map((r) => [String(r._id), r]));
      const members = await C.WDTeamMember.find({
        ...PUBLISHED,
        roleId: { $in: roles.map((r) => r._id) },
      }).lean<any[]>();

      const grouped = visibleGroups
        .map((group) => {
          const groupId = String(group._id);
          const groupMembers = members
            .filter((m) => {
              const r = m.roleId ? roleMap.get(String(m.roleId)) : undefined;
              return r && String(r.group) === groupId;
            })
            .sort((a, b) => {
              const oa = manualOrder(a.order) ?? Number.POSITIVE_INFINITY;
              const ob = manualOrder(b.order) ?? Number.POSITIVE_INFINITY;
              if (oa !== ob) return oa - ob;
              const ra = roleMap.get(String(a.roleId))?.rank ?? 0;
              const rb = roleMap.get(String(b.roleId))?.rank ?? 0;
              if (ra !== rb) return ra - rb;
              return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            })
            .map((m) => {
              const r = roleMap.get(String(m.roleId))!;
              return {
                _id: String(m._id),
                name: m.name,
                role: r.title,
                roleId: String(r._id),
                roleRank: r.rank ?? 0,
                specialization: m.specialization || "",
                experience: m.experience || "",
                bio: m.bio || "",
                skills: Array.isArray(m.skills) ? m.skills : [],
                image: m.image || "",
                linkedin: m.linkedin || "",
                instagram: m.instagram || "",
                github: m.github || "",
                website: m.website || "",
                email: m.email || "",
                order: typeof m.order === "number" ? m.order : undefined,
                featured: !!m.featured,
                status: m.status || "published",
              };
            });
          return {
            _id: groupId,
            name: group.name,
            order: group.order,
            layout: group.layout || "grid",
            members: groupMembers,
          };
        })
        .filter((g) => g.members.length > 0);
      return void res.json({ groups: grouped });
    }
    const filter: Record<string, unknown> = everything ? {} : { ...PUBLISHED };
    for (const name of def.filters || []) {
      const value = req.query[name];
      if (typeof value === "string" && value) filter[name] = value;
    }
    if (def.type !== "content") res.set("Cache-Control", "no-store");
    res.json(await def.model.find(filter).sort(def.sort).lean());
  });

  router.get("/:id", async (req, res) => {
    const everything = def.type !== "content" || req.query.all === "true";
    if (everything && !(await gate.check(req, res, def.section))) return;
    const doc = await byId(req.params.id);
    if (!doc || (!everything && ["draft", "archived"].includes(doc.status))) {
      notFound(res);
      return;
    }
    res.json(doc);
  });

  if (def.type === "request") {
    // Public form submission.
    router.post("/", deps.formLimiter, async (req, res) => {
      const parsed = def.form!.safeParse(req.body);
      if (!parsed.success) {
        badRequest(res, parsed.error);
        return;
      }
      const doc = await def.model.create(parsed.data);
      deps
        .notify(def.section, def.label, parsed.data)
        .catch((error: Error) => console.error("Admin alert email failed:", error.message));
      // A receipt for the visitor, when they gave an email address.
      const email = (parsed.data as { email?: string }).email;
      if (email)
        deps
          .receipt(def.section, def.label, email, String(doc._id))
          .catch((error: Error) => console.error("Visitor receipt email failed:", error.message));
      res.status(201).json({ success: true, reference: String(doc._id) });
    });
    if (def.studentModel) {
      router.put("/:id/accept", admin, async (req, res) => {
        if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);
        // One atomic step: only the request that changes the status creates the student.
        const doc = await def.model.findOneAndUpdate(
          { _id: req.params.id, status: { $ne: "accepted" } },
          { status: "accepted", rejectedAt: null },
          { returnDocument: "after" },
        );
        if (!doc) {
          if (await def.model.exists({ _id: req.params.id }))
            res.status(409).json({ message: "This enrollment is already accepted." });
          else notFound(res);
          return;
        }
        const student = await def.studentModel!.create({
          name: doc.fullName,
          program: doc.course,
          verified: true,
        });
        await logAction(res.locals.admin, `Accepted enrollment: ${doc.fullName}`);
        res.json({ enrollment: doc, student });
      });
      router.put("/:id/reject", admin, async (req, res) => {
        const doc = await byId(String(req.params.id));
        if (!doc) return void notFound(res);
        doc.status = "rejected";
        doc.rejectedAt = new Date();
        await doc.save();
        await logAction(res.locals.admin, `Rejected enrollment: ${doc.fullName}`);
        res.json(doc);
      });
    } else {
      router.patch("/:id/read", admin, async (req, res) => {
        const read = req.body?.read === undefined ? true : req.body.read;
        if (typeof read !== "boolean") {
          res.status(400).json({ message: "read must be true or false." });
          return;
        }
        const doc = await byId(String(req.params.id));
        if (!doc) return void notFound(res);
        doc.read = read;
        await doc.save();
        res.json(doc);
      });
    }
  } else {
    // Team only: copies the members that are built into the website design
    // (content/team.json) into the list, so admins can edit them.
    if (def.key === "wd-team")
      router.post("/import-original", admin, async (_req, res) => {
        if (await def.model.exists({})) {
          res.status(409).json({ message: "The team list already has members." });
          return;
        }
        const rawMembers = await originalTeamWithEdits();
        const docs = await def.model.insertMany(
          rawMembers.map((m) => ({ ...m, status: "published" })),
        );
        await migrateTeam();
        const populated = await def.model.find({ _id: { $in: docs.map((d) => d._id) } }).lean();
        await logAction(res.locals.admin, `Copied ${populated.length} original team members`);
        res.status(201).json(populated);
      });
    router.post("/", admin, async (req, res) => {
      const parsed = def.schema!.safeParse(req.body);
      if (!parsed.success) return void badRequest(res, parsed.error);
      const data: Record<string, any> = { ...parsed.data };
      if (def.key === "wd-team-groups") {
        const dup = await C.TeamGroup.findOne({ name: data.name })
          .collation({ locale: "en", strength: 2 })
          .lean();
        if (dup)
          return void res.status(409).json({ message: "A team group with this name already exists." });
      }
      if (def.key === "wd-team-roles") {
        if (!(await C.TeamGroup.exists({ _id: data.group }))) {
          return void res.status(400).json({
            message: "Please check the form fields (group: Referenced team group does not exist.)",
            errors: { group: "Referenced team group does not exist." },
          });
        }
        const dup = await C.TeamRole.findOne({ group: data.group, title: data.title })
          .collation({ locale: "en", strength: 2 })
          .lean();
        if (dup)
          return void res
            .status(409)
            .json({ message: "A team role with this title already exists in this group." });
      }
      if (def.key === "wd-team") {
        const roleDoc = await C.TeamRole.findById(data.roleId).lean<{ _id: any; title: string }>();
        if (!roleDoc) {
          return void res.status(400).json({
            message: "Please check the form fields (roleId: Referenced team role does not exist.)",
            errors: { roleId: "Referenced team role does not exist." },
          });
        }
        if (!data.role) data.role = roleDoc.title;
        if (data.order === null) delete data.order;
      }
      const doc = await def.model.create(data);
      await logAction(res.locals.admin, `Created ${def.label.toLowerCase()}: ${doc[def.titleField]}`);
      res.status(201).json(doc);
    });
    router.put("/:id", admin, async (req, res) => {
      const parsed = def.schema!.partial().safeParse(req.body);
      if (!parsed.success) return void badRequest(res, parsed.error);
      if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);
      const before = await def.model.findById(req.params.id).lean<Record<string, unknown>>();
      if (!before) return void notFound(res);
      const data: Record<string, any> = { ...parsed.data };
      const unset: Record<string, 1> = {};
      if (def.key === "wd-team-groups" && data.name) {
        const dup = await C.TeamGroup.findOne({ name: data.name, _id: { $ne: req.params.id } })
          .collation({ locale: "en", strength: 2 })
          .lean();
        if (dup)
          return void res.status(409).json({ message: "A team group with this name already exists." });
      }
      if (def.key === "wd-team-roles") {
        const targetGroup = data.group ?? before.group;
        const targetTitle = data.title ?? before.title;
        if (data.group && !(await C.TeamGroup.exists({ _id: data.group }))) {
          return void res.status(400).json({
            message: "Please check the form fields (group: Referenced team group does not exist.)",
            errors: { group: "Referenced team group does not exist." },
          });
        }
        const dup = await C.TeamRole.findOne({
          group: targetGroup,
          title: targetTitle,
          _id: { $ne: req.params.id },
        })
          .collation({ locale: "en", strength: 2 })
          .lean();
        if (dup)
          return void res
            .status(409)
            .json({ message: "A team role with this title already exists in this group." });
      }
      if (def.key === "wd-team") {
        if (data.roleId) {
          const roleDoc = await C.TeamRole.findById(data.roleId).lean<{ _id: any; title: string }>();
          if (!roleDoc) {
            return void res.status(400).json({
              message: "Please check the form fields (roleId: Referenced team role does not exist.)",
              errors: { roleId: "Referenced team role does not exist." },
            });
          }
          if (data.role === undefined) data.role = roleDoc.title;
        }
        if (data.order === null) {
          delete data.order;
          unset.order = 1;
        }
      }
      const updateOp = Object.keys(unset).length ? { $set: data, $unset: unset } : data;
      const doc = await def.model.findByIdAndUpdate(req.params.id, updateOp, {
        returnDocument: "after",
        runValidators: true,
      });
      if (!doc) return void notFound(res);
      // A replaced or removed photo/file is deleted if nothing else uses it.
      const after = doc.toObject();
      await releaseFiles(
        Object.entries(before)
          .filter(([key, value]) => typeof value === "string" && after[key] !== value)
          .map(([, value]) => value as string),
        deps.media,
      );
      await logAction(res.locals.admin, `Updated ${def.label.toLowerCase()}: ${doc[def.titleField]}`);
      res.json(doc);
    });
  }

  router.delete("/:id", admin, async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) return void notFound(res);
    if (def.key === "wd-team-groups" && (await C.TeamRole.exists({ group: req.params.id }))) {
      return void res.status(409).json({
        message: "Cannot delete a group that has roles. Delete or reassign its roles first.",
      });
    }
    if (def.key === "wd-team-roles" && (await C.WDTeamMember.exists({ roleId: req.params.id }))) {
      return void res.status(409).json({
        message: "Cannot delete a role that is assigned to team members. Reassign those members first.",
      });
    }
    const doc = await def.model.findByIdAndDelete(req.params.id);
    if (!doc) return void notFound(res);
    await releaseFiles(textValues(doc.toObject()), deps.media);
    await logAction(res.locals.admin, `Deleted ${def.label.toLowerCase()}: ${doc[def.titleField]}`);
    res.json({ message: `${def.label} deleted.` });
  });

  router.use((error: any, _req: Request, res: Response, next: NextFunction) => {
    if (error?.name === "CastError") return void notFound(res);
    if (error?.name === "ValidationError")
      return void res.status(400).json({ message: error.message });
    if (error?.code === 11000) {
      const field = Object.keys(error.keyValue || {})[0] || "value";
      return void res.status(409).json({
        message: `A ${def.label.toLowerCase()} with this ${field} already exists.`,
      });
    }
    next(error);
  });
  return router;
}

// Removes enrollments that were rejected more than 24 hours ago (old API behaviour).
export async function purgeRejectedEnrollments(now = Date.now()) {
  const cutoff = new Date(now - 24 * 60 * 60 * 1000);
  const results = await Promise.all(
    [R.CAEnrollment, R.WDEnrollment].map((m) =>
      m.deleteMany({ status: "rejected", rejectedAt: { $lte: cutoff } }),
    ),
  );
  return results.reduce((n, r) => n + r.deletedCount, 0);
}
