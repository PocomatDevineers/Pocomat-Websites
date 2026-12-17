// npm run import:legacy [folder]   (default folder: data)
// One-time import of the JSON files the previous server used:
//   admin.json    -> Admin accounts
//   content.json  -> page edits, media list, activity log, certificates and list entries
//   requests.json -> form submissions
// Safe to run twice: records that already exist are skipped.
import "dotenv/config";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { loadConfig, root } from "../config.js";
import { connectDatabase, disconnectDatabase } from "../db.js";
import { Audit, CmsPage, Media } from "../models/cms.js";
import * as C from "../models/content.js";
import { Admin, CACertificate } from "../models/people.js";
import * as R from "../models/requests.js";
import { CODE, type Section } from "../sections.js";
import { migrateTeam } from "./migrate-team.js";

type Json = Record<string, any>;
const read = (file: string) => (existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Json) : null);
const status = (s: string) => (["draft", "published", "archived"].includes(s) ? s : "published");

// Where each old list entry goes, and how its generic fields map.
const collections: Record<string, [any, (i: Json) => Json]> = {
  "academy:news": [C.CANews, (i) => ({ title: i.title, description: i.description || i.title, tag: i.category || "General", image: i.image || "", date: i.date || undefined })],
  "devineers:news": [C.WDNews, (i) => ({ title: i.title, description: i.description || i.title, tag: i.category || "General", image: i.image || "", date: i.date || undefined })],
  "study:news": [C.AbroadNews, (i) => ({ title: i.title, description: i.description || i.title, tag: i.category || "General", image: i.image || "", date: i.date || undefined })],
  "academy:downloads": [C.CADownload, (i) => ({ name: i.title, description: i.description || "", image: i.image || "", link: i.url || "#" })],
  "devineers:downloads": [C.WDDownload, (i) => ({ name: i.title, description: i.description || "", image: i.image || "", link: i.url || "#" })],
  "study:downloads": [C.AbroadDownload, (i) => ({ name: i.title, description: i.description || "", image: i.image || "", link: i.url || "#" })],
  "devineers:team": [C.WDTeamMember, (i) => ({ name: i.title, role: i.description || "Team member", image: i.image || "" })],
  "devineers:portfolio": [C.WDPortfolio, (i) => ({ title: i.title, category: i.category || "website", description: i.description || "", image: i.image || "", liveUrl: i.url || "" })],
  "academy:testimonials": [C.CATestimonial, (i) => ({ name: i.title, text: i.description || i.title, image: i.image || "" })],
  "devineers:testimonials": [C.WDTestimonial, (i) => ({ name: i.title, text: i.description || i.title, image: i.image || "" })],
  "study:testimonials": [C.AbroadTestimonial, (i) => ({ name: i.title, text: i.description || i.title, image: i.image || "" })],
};

const requestKinds: Record<string, [any, (p: Json) => Json]> = {
  contact: [R.WDContact, (p) => ({ name: p.fullName, email: p.email || "", phone: p.phone || "", subject: p.subject || "General enquiry", message: p.message })],
  "academy-contact": [R.CAContact, (p) => ({ name: p.fullName, email: p.email || "", phone: p.phone || "", subject: p.subject || "General enquiry", message: p.message })],
  enrollment: [R.WDEnrollment, (p) => ({ fullName: p.fullName, email: p.email, phone: p.phone, address: p.address, qualification: p.qualification, course: p.course, preferredTime: p.preferredTime, guardianName: p.guardian || "", notes: p.notes || "" })],
  "academy-enrollment": [R.CAEnrollment, (p) => ({ fullName: p.fullName, email: p.email, phone: p.phone, address: p.address, qualification: p.qualification, course: p.course, preferredTime: p.preferredTime, guardianName: p.guardian || "", notes: p.notes || "" })],
  quote: [R.WDQuote, (p) => ({ fullName: p.fullName, email: p.email, phone: p.phone, service: p.service, budget: p.budget, timeline: p.timeline, details: p.details })],
  "study-contact": [R.AbroadContact, (p) => ({ name: p.fullName, email: p.email, phone: p.phone, location: p.location || "", age: p.age || "", message: p.message })],
  "study-eligibility": [R.AbroadApplication, (p) => ({ fullName: p.fullName, email: p.email, phone: p.phone, qualification: p.qualification, gpa: p.gpa || "", completionYear: p.completionYear || "", destination: p.destination || "", intake: p.intake || "", englishTest: p.takenTest || "", testType: p.testType || "", score: p.score || "", agreeToContact: p.consent === "on" })],
  consultation: [R.AbroadSeatBooking, (p) => ({ fullName: p.fullName, email: p.email || "", phone: p.phone, location: p.location || "", preferredBatch: p.preferredTime || "Morning Batch", course: "Book Consultation", type: "consultation" })],
};

export async function importLegacy(folder: string) {
  const report: Record<string, number> = {};
  const add = (k: string) => (report[k] = (report[k] || 0) + 1);

  const admins = read(path.join(folder, "admin.json"));
  for (const a of admins?.accounts || []) {
    const email = String(a.email).toLowerCase();
    const codes = (a.sections as Section[]).map((s) => CODE[s]).filter(Boolean);
    if (await Admin.exists({ email })) continue;
    const first = !(await Admin.exists({ role: "super-admin" }));
    await Admin.create({ email, name: email.split("@")[0], role: first ? "super-admin" : "admin", sections: first ? ["ca", "abroad", "wd"] : codes });
    add("admins");
  }

  const content = read(path.join(folder, "content.json"));
  if (content) {
    for (const [p, page] of Object.entries<Json>(content.pages || {})) {
      if (await CmsPage.exists({ path: p })) continue;
      await CmsPage.create({ path: p, title: page.title || "", fields: Object.entries(page.fields || {}).map(([id, value]) => ({ id, value: String(value) })) });
      add("pages");
    }
    for (const m of content.media || []) {
      if (await Media.exists({ url: m.url })) continue;
      await Media.create({ name: m.name, url: m.url, storage: "local", type: m.type, bytes: m.bytes, section: m.section || "devineers" });
      add("media");
    }
    for (const a of content.audit || [])
      if (a.section && !(await Audit.exists({ at: a.at, email: a.email, action: a.action }))) {
        await Audit.create(a);
        add("activity");
      }
    for (const c of content.certificates || []) {
      const code = String(c.certificateNumber).toUpperCase();
      if (await CACertificate.exists({ certificateCode: code })) continue;
      // The old records had one date; it fills both date fields. Edit the Nepali date in the admin panel.
      await CACertificate.create({ certificateCode: code, studentName: c.studentName, course: c.course, issueDate: c.issuedAt, nepaliDate: c.issuedAt, status: c.active ? "Verified" : "Revoked" });
      add("certificates");
    }
    for (const [key, col] of Object.entries<Json>(content.collections || {})) {
      if (!col.managed || !collections[key]) continue;
      const [model, map] = collections[key];
      for (const item of col.items || []) {
        const doc: Json = { ...map(item), status: status(item.status) };
        const titleKey = "title" in doc ? "title" : "name";
        if (await model.exists({ [titleKey]: doc[titleKey] })) continue;
        await model.create(doc);
        add(key);
      }
    }
    if (report["devineers:team"]) {
      await migrateTeam();
    }
  }

  const requests = read(path.join(folder, "requests.json"));
  for (const r of (requests as unknown as Json[] | null) || []) {
    const target = requestKinds[r.kind];
    if (!target) continue;
    const [model, map] = target;
    const createdAt = new Date(r.createdAt);
    const doc = map(r.payload || {});
    if (await model.exists({ createdAt, ...("email" in doc && doc.email ? { email: doc.email } : {}) })) continue;
    const done = ["resolved", "archived"].includes(r.status);
    await model.create({ ...doc, ...("status" in model.schema.paths ? {} : { read: done }), createdAt });
    add("requests");
  }
  return report;
}

const isMain = process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/import-legacy.ts");
if (isMain) {
  try {
    const folder = path.resolve(root, process.argv[2] || "data");
    await connectDatabase(loadConfig().mongoUri);
    const report = await importLegacy(folder);
    console.log(Object.keys(report).length ? report : "Nothing new to import.");
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}
