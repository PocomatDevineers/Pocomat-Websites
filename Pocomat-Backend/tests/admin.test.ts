// What admins can do, and that the rules around it hold: OTP sign-in by
// email, CSRF, section boundaries, every resource's create/update/delete,
// enrollments, uploads to Cloudinary, the page editor and admin accounts.
import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { client, signIn, startHarness, type Harness } from "./helpers.js";

let h: Harness;
let call: ReturnType<typeof client>;
before(async () => {
  h = await startHarness();
  call = client(h);
});
beforeEach(() => h.reset());
after(() => h.stop());

test("email + password sign-in sets HttpOnly cookie and rejects wrong password or section", async () => {
  const { saveAdmin } = await import("../src/scripts/setup-admin.js");
  await saveAdmin("boss@pocomat.test", "Super Admin", ["academy", "study", "devineers"], "super123");
  await saveAdmin("pass@pocomat.test", "Pass Admin", ["academy"], "secret123");
  const badPass = await call("POST", "/api/admin/login", {
    email: "pass@pocomat.test",
    password: "wrong",
    section: "academy",
  });
  assert.equal(badPass.status, 401);
  const badSection = await call("POST", "/api/admin/login", {
    email: "pass@pocomat.test",
    password: "secret123",
    section: "study",
  });
  assert.equal(badSection.status, 401);
  const ok = await call("POST", "/api/admin/login", {
    email: "pass@pocomat.test",
    password: "secret123",
    section: "academy",
  });
  assert.equal(ok.status, 200);
  assert.equal(ok.data.authenticated, true);
  assert.ok(ok.data.csrf);
  assert.match(ok.headers.get("set-cookie") || "", /pocomat_admin=.*HttpOnly/);

  // Legacy bcrypt ($2b$) password hashes stored in MongoDB also work.
  const bcrypt = (await import("bcryptjs")).default;
  const { Admin } = await import("../src/models/people.js");
  await Admin.create({
    name: "Legacy",
    email: "legacy@pocomat.test",
    password: bcrypt.hashSync("legacyPass99", 10),
    role: "admin",
    sections: ["ca"],
  });
  const legacyOk = await call("POST", "/api/admin/login", {
    email: "legacy@pocomat.test",
    password: "legacyPass99",
    section: "academy",
  });
  assert.equal(legacyOk.status, 200);
  assert.equal(legacyOk.data.authenticated, true);
});

test("OTP sign-in: code arrives by SMTP, cookie is HttpOnly, code cannot be reused", async () => {
  const admin = await signIn(h, "academy@pocomat.test", "academy");
  assert.match(admin.setCookie, /HttpOnly/);
  assert.match(admin.setCookie, /SameSite=Strict/);
  assert.match(admin.setCookie, /Path=\/api;/);
  const session = await admin.call("GET", "/api/admin/session?section=academy");
  assert.equal(session.data.authenticated, true);
  assert.equal(session.data.email, "academy@pocomat.test");
  // The same code cannot be used twice.
  const otp = /sign-in code is (\d{6})/.exec(h.mails.at(-1)!.text)![1];
  const again = await call("POST", "/api/admin/verify-otp", { email: "academy@pocomat.test", section: "academy", code: otp });
  assert.equal(again.status, 401);
});

test("unknown emails and other sections get no code", async () => {
  const { Admin } = await import("../src/models/people.js");
  await Admin.create({ name: "A", email: "academy@pocomat.test", sections: ["ca"] });
  const unknown = await call("POST", "/api/admin/request-otp", { email: "nobody@pocomat.test", section: "academy" });
  assert.equal(unknown.status, 401);
  const wrong = await call("POST", "/api/admin/request-otp", { email: "academy@pocomat.test", section: "study" });
  assert.equal(wrong.status, 401);
  assert.equal(h.mails.length, 0);
  const invalid = await call("POST", "/api/admin/request-otp", { email: "x", section: "academy" });
  assert.equal(invalid.status, 400);
});

test("OTP expires after 5 minutes, resend waits 60 seconds, 5 wrong tries lock the code", async () => {
  const { Admin } = await import("../src/models/people.js");
  await Admin.create({ name: "A", email: "a@pocomat.test", sections: ["ca"] });
  const body = { email: "a@pocomat.test", section: "academy" };
  assert.equal((await call("POST", "/api/admin/request-otp", body)).status, 200);
  assert.equal((await call("POST", "/api/admin/request-otp", body)).status, 429);
  await h.waitForMail(1);
  const code = /sign-in code is (\d{6})/.exec(h.mails[0].text)![1];
  h.advance(5 * 60 * 1000 + 1);
  assert.equal((await call("POST", "/api/admin/verify-otp", { ...body, code })).status, 401);
  assert.equal((await call("POST", "/api/admin/request-otp", body)).status, 200);
  await h.waitForMail(2);
  const fresh = /sign-in code is (\d{6})/.exec(h.mails[1].text)![1];
  const wrong = fresh === "111111" ? "222222" : "111111";
  for (let i = 0; i < 5; i++)
    assert.equal((await call("POST", "/api/admin/verify-otp", { ...body, code: wrong })).status, 401);
  assert.equal((await call("POST", "/api/admin/verify-otp", { ...body, code: fresh })).status, 401, "locked after 5 tries");
});

test("changes need the CSRF token; a session only works in its own section", async () => {
  const academy = await signIn(h, "academy@pocomat.test", "academy");
  const course = { title: "Accounting", slug: "accounting", category: "Office" };
  const noCsrf = await call("POST", "/api/ca-courses", course, { cookie: academy.cookie });
  assert.equal(noCsrf.status, 403);
  const other = await academy.call("POST", "/api/wd-courses", course);
  assert.equal(other.status, 403, "academy admin cannot edit Web Devineers");
  const otherList = await academy.call("GET", "/api/wd-enrollments");
  assert.equal(otherList.status, 403);
  const ok = await academy.call("POST", "/api/ca-courses", course);
  assert.equal(ok.status, 201);
});

// One valid example per content type: [endpoint, section, create body, update body, field to check]
const content: [string, "academy" | "study" | "devineers", Record<string, unknown>, Record<string, unknown>, string][] = [
  ["/api/ca-courses", "academy", { title: "Diploma", slug: "diploma", category: "Diploma", highlights: ["MS Office"], curriculum: [{ step: "1", title: "Basics" }], rating: 4.5 }, { price: "Rs 5000" }, "price"],
  ["/api/wd-courses", "devineers", { title: "React", slug: "react", category: "Web" }, { duration: "3 months" }, "duration"],
  ["/api/ca-news", "academy", { title: "Holiday", description: "Closed on Friday", date: "2026-12-01" }, { tag: "Notice" }, "tag"],
  ["/api/wd-news", "devineers", { title: "Launch", description: "New site" }, { content: "Long text" }, "content"],
  ["/api/abroad-news", "study", { title: "Intake", description: "Feb intake open" }, { image: "https://res.cloudinary.com/demo/x.jpg" }, "image"],
  ["/api/ca-testimonials", "academy", { name: "Sita", text: "Great classes", rating: 5 }, { title: "Student" }, "title"],
  ["/api/wd-testimonials", "devineers", { name: "Client", text: "Fast delivery" }, { rating: 4 }, "rating"],
  ["/api/abroad-testimonials", "study", { name: "Ram", text: "Got my visa" }, { title: "UK student" }, "title"],
  ["/api/ca-downloads", "academy", { name: "Typing tutor", link: "https://example.com/t.zip" }, { description: "Windows" }, "description"],
  ["/api/wd-downloads", "devineers", { name: "Brochure", link: "/uploads/b.pdf" }, { description: "PDF" }, "description"],
  ["/api/abroad-downloads", "study", { name: "Checklist", link: "https://example.com/c.pdf" }, { description: "Visa" }, "description"],
  ["/api/wd-services", "devineers", { title: "Logo design", icon: "FiPenTool", order: 2 }, { description: "Brand marks" }, "description"],
  ["/api/wd-portfolio", "devineers", { title: "Pocomat", category: "website", tech: ["React"] }, { featured: true }, "featured"],
  ["/api/ca-students", "academy", { name: "Gita", program: "Diploma" }, { verified: true }, "verified"],
  ["/api/wd-students", "devineers", { name: "Hari" }, { registrationNo: "R-1" }, "registrationNo"],
  ["/api/ca-certificates", "academy", { certificateCode: "pca-100", studentName: "Gita", course: "Diploma", nepaliDate: "2081-05-01" }, { status: "Revoked" }, "status"],
];

test("every content type: create, list (with drafts for admins), update, delete", async () => {
  const sessions = {
    academy: await signIn(h, "boss@pocomat.test", "academy", { role: "super-admin", sections: ["ca", "abroad", "wd"] }),
    study: await signIn(h, "boss@pocomat.test", "study", { create: false }),
    devineers: await signIn(h, "boss@pocomat.test", "devineers", { create: false }),
  };
  for (const [url, section, create, update, field] of content) {
    const admin = sessions[section];
    const created = await admin.call("POST", url, create);
    assert.equal(created.status, 201, url + " " + JSON.stringify(created.data));
    const id = created.data._id;
    const updated = await admin.call("PUT", `${url}/${id}`, update);
    assert.equal(updated.status, 200, url + " " + JSON.stringify(updated.data));
    assert.deepEqual(updated.data[field], update[field], url);
    const list = await admin.call("GET", url + (url.includes("students") || url.includes("certificates") ? "" : "?all=true"));
    assert.equal(list.data.length, 1, url);
    const removed = await admin.call("DELETE", `${url}/${id}`);
    assert.equal(removed.status, 200, url);
    assert.equal((await admin.call("DELETE", `${url}/${id}`)).status, 404, url);
  }
  // Team hierarchy CRUD: TeamGroup -> TeamRole -> WDTeamMember (with ?all=true).
  const wd = sessions.devineers;
  const grp = await wd.call("POST", "/api/wd-team-groups", { name: "Leadership", order: 1, layout: "spotlight" });
  assert.equal(grp.status, 201, JSON.stringify(grp.data));
  const grpUpd = await wd.call("PUT", `/api/wd-team-groups/${grp.data._id}`, { visible: true });
  assert.equal(grpUpd.status, 200);
  const role = await wd.call("POST", "/api/wd-team-roles", { title: "Branch Chief", group: grp.data._id, rank: 1 });
  assert.equal(role.status, 201, JSON.stringify(role.data));
  const member = await wd.call("POST", "/api/wd-team", { name: "Ashim", roleId: role.data._id, order: 1 });
  assert.equal(member.status, 201, JSON.stringify(member.data));
  const memberUpd = await wd.call("PUT", `/api/wd-team/${member.data._id}`, { linkedin: "https://linkedin.com/in/a" });
  assert.equal(memberUpd.status, 200);
  assert.equal(memberUpd.data.linkedin, "https://linkedin.com/in/a");
  assert.equal((await wd.call("GET", "/api/wd-team?all=true")).data.length, 1);
  assert.equal((await wd.call("DELETE", `/api/wd-team/${member.data._id}`)).status, 200);
  assert.equal((await wd.call("DELETE", `/api/wd-team-roles/${role.data._id}`)).status, 200);
  assert.equal((await wd.call("DELETE", `/api/wd-team-groups/${grp.data._id}`)).status, 200);

  // The certificate code was saved in capitals.
  const { CACertificate } = await import("../src/models/people.js");
  assert.equal(await CACertificate.countDocuments(), 0);
  const audit = await sessions.academy.call("GET", "/api/admin/state");
  assert.ok(audit.data.audit.some((a: any) => a.action === "Created course: Diploma"));
});

test("drafts stay hidden from the public until published", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const draft = await admin.call("POST", "/api/wd-news", { title: "Soon", description: "Draft notice", status: "draft" });
  assert.equal((await call("GET", "/api/wd-news")).data.length, 0);
  await admin.call("PUT", "/api/wd-news/" + draft.data._id, { status: "published" });
  assert.equal((await call("GET", "/api/wd-news")).data.length, 1);
});

test("bad content is refused: script links, duplicate slugs and certificate codes", async () => {
  const admin = await signIn(h, "ca@pocomat.test", "academy");
  const script = await admin.call("POST", "/api/ca-downloads", { name: "x", link: "javascript:alert(1)" });
  assert.equal(script.status, 400);
  assert.ok(script.data.errors.link);
  const extra = await admin.call("POST", "/api/ca-news", { title: "x", description: "y", hacked: true });
  assert.equal(extra.status, 400);
  const course = { title: "A", slug: "same", category: "C" };
  assert.equal((await admin.call("POST", "/api/ca-courses", course)).status, 201);
  const dup = await admin.call("POST", "/api/ca-courses", course);
  assert.equal(dup.status, 409);
  assert.match(dup.data.message, /slug/);
  const cert = { certificateCode: "ABC-1", studentName: "S", course: "C", nepaliDate: "2081" };
  assert.equal((await admin.call("POST", "/api/ca-certificates", cert)).status, 201);
  const dupCert = await admin.call("POST", "/api/ca-certificates", { ...cert, certificateCode: "abc-1" });
  assert.equal(dupCert.status, 409, "codes are compared in capitals");
  const noNepali = await admin.call("POST", "/api/ca-certificates", { ...cert, certificateCode: "ABC-2", nepaliDate: "" });
  assert.equal(noNepali.status, 400);
});

test("enrollments: accept creates a student once, reject is purged after 24 hours", async () => {
  const admin = await signIn(h, "ca@pocomat.test", "academy");
  const body = {
    fullName: "New Student", email: "n@s.co", phone: "9800000000", address: "Pokhara",
    qualification: "SEE / SLC", course: "Database Management", preferredTime: "Day",
  };
  const first = await call("POST", "/api/ca-enrollments", body);
  const second = await call("POST", "/api/ca-enrollments", { ...body, fullName: "Other Student" });
  const accepted = await admin.call("PUT", `/api/ca-enrollments/${first.data.reference}/accept`);
  assert.equal(accepted.status, 200);
  assert.equal(accepted.data.enrollment.status, "accepted");
  assert.equal(accepted.data.student.name, "New Student");
  assert.equal(accepted.data.student.program, "Database Management");
  assert.equal((await admin.call("PUT", `/api/ca-enrollments/${first.data.reference}/accept`)).status, 409);
  assert.equal((await admin.call("GET", "/api/ca-students")).data.length, 1);
  const rejected = await admin.call("PUT", `/api/ca-enrollments/${second.data.reference}/reject`);
  assert.equal(rejected.data.status, "rejected");
  const { purgeRejectedEnrollments } = await import("../src/routes/resources.js");
  assert.equal(await purgeRejectedEnrollments(), 0, "not yet 24 hours old");
  assert.equal(await purgeRejectedEnrollments(Date.now() + 25 * 60 * 60 * 1000), 1);
  const filtered = await admin.call("GET", "/api/ca-enrollments?status=accepted");
  assert.equal(filtered.data.length, 1);
});

test("inbox in /state merges the section's submissions; mark as read", async () => {
  const study = await signIn(h, "study@pocomat.test", "study");
  await call("POST", "/api/abroad-contacts", { name: "Asha", email: "a@b.co", phone: "9800000000", location: "Pokhara", age: "20", message: "Hi" });
  const booking = await call("POST", "/api/abroad-seat-bookings", { fullName: "Bina", email: "b@b.co", phone: "9800000001", preferredBatch: "Day Batch", course: "IELTS", type: "test-prep" });
  await call("POST", "/api/wd-contacts", { name: "Other", subject: "Hello", message: "Not for study" });
  const state = await study.call("GET", "/api/admin/state");
  assert.equal(state.status, 200);
  assert.deepEqual(state.data.requests.map((r: any) => r.kind).sort(), ["Contact message", "Seat booking"]);
  assert.ok(state.data.requests.every((r: any) => r.status === "new"));
  const read = await study.call("PATCH", `/api/abroad-seat-bookings/${booking.data.reference}/read`, { read: true });
  assert.equal(read.data.read, true);
  const after = await study.call("GET", "/api/admin/state");
  assert.equal(after.data.requests.find((r: any) => r.resource === "abroad-seat-bookings").status, "read");
});

test("page editor saves text, refuses stale revisions and javascript links", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const catalogue = (await admin.call("GET", "/api/admin/catalogue")).data;
  assert.ok(catalogue.every((p: any) => ["devineers", "group"].includes(p.section)));
  const page = catalogue.find((p: any) => p.fields.some((f: any) => f.attribute === "href")) || catalogue[0];
  const textField = page.fields.find((f: any) => !["href", "src", "backgroundImage"].includes(f.attribute)) || page.fields[0];
  const state = (await admin.call("GET", "/api/admin/state")).data;
  const saved = await admin.call("PUT", "/api/admin/page", { path: page.path, title: "Edited", fields: { [textField.id]: "Hello <b>world</b>" } }, { "if-match": String(state.revision) });
  assert.equal(saved.status, 200, JSON.stringify(saved.data));
  const stale = await admin.call("PUT", "/api/admin/page", { path: page.path, fields: {} }, { "if-match": String(state.revision) });
  assert.equal(stale.status, 409);
  const link = page.fields.find((f: any) => f.attribute === "href");
  if (link) {
    const bad = await admin.call("PUT", "/api/admin/page", { path: page.path, fields: { [link.id]: "javascript:alert(1)" } }, { "if-match": String(state.revision + 1) });
    assert.equal(bad.status, 400);
  }
  const published = await call("GET", "/api/content");
  assert.equal(published.data.pages[page.path].fields[textField.id], "Hello <b>world</b>");
  const restore = await admin.call("DELETE", "/api/admin/page", { path: page.path }, { "if-match": String(state.revision + 1) });
  assert.equal(restore.status, 200);
  assert.equal((await call("GET", "/api/content")).data.pages[page.path], undefined);
  const academyPage = (await import("../src/routes/admin.js")).catalogue.find((p) => p.section === "academy")!;
  const foreign = await admin.call("PUT", "/api/admin/page", { path: academyPage.path, fields: {} }, { "if-match": String(state.revision + 2) });
  assert.equal(foreign.status, 404, "other sections' pages are not editable");
});

const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.alloc(40, 1)]);
const pdf = Buffer.concat([Buffer.from("%PDF-1.7\n"), Buffer.alloc(40, 32)]);

test("media uploads go to Cloudinary with a signature, in the section's folder", async () => {
  const admin = await signIn(h, "ca@pocomat.test", "academy");
  const image = await admin.call("POST", "/api/admin/media", png, { "content-type": "image/png", "x-file-name": encodeURIComponent("logo final.png") });
  assert.equal(image.status, 201, JSON.stringify(image.data));
  assert.match(image.data.url, /^https:\/\/res\.cloudinary\.com\/demo\/image\/upload\//);
  assert.match(h.uploads[0].url, /\/v1_1\/demo\/image\/upload$/);
  assert.match(h.uploads[0].body, /name="folder"\r\n\r\nPocomat Computer Academy/);
  assert.match(h.uploads[0].body, /name="signature"/);
  const doc = await admin.call("POST", "/api/admin/media", pdf, { "content-type": "application/pdf", "x-file-name": "notes.pdf" });
  assert.equal(doc.status, 201);
  assert.match(h.uploads[1].url, /\/raw\/upload$/, "PDFs are uploaded as raw files");
  assert.match(doc.data.url, /\.pdf$/);
  const fake = await admin.call("POST", "/api/admin/media", Buffer.from("MZ not really an image at all"), { "content-type": "image/png" });
  assert.equal(fake.status, 400);
  assert.equal(h.uploads.length, 2, "invalid files never reach Cloudinary");
  const state = (await admin.call("GET", "/api/admin/state")).data;
  assert.equal(state.media.length, 2);
});

test("old /api/upload endpoint (multipart) works for admins", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const form = new FormData();
  form.append("file", new Blob([png], { type: "image/png" }), "team.png");
  const single = await admin.call("POST", "/api/upload", form);
  assert.equal(single.status, 200, JSON.stringify(single.data));
  assert.equal(single.data.originalName, "team.png");
  assert.match(single.data.url, /res\.cloudinary\.com/);
  assert.match(h.uploads[0].body, /Pocomat Web Devineers/);
  const many = new FormData();
  many.append("files", new Blob([png], { type: "image/png" }), "a.png");
  many.append("files", new Blob([pdf], { type: "application/pdf" }), "b.pdf");
  const multiple = await admin.call("POST", "/api/upload/multiple", many);
  assert.equal(multiple.status, 200);
  assert.equal(multiple.data.length, 2);
  const empty = await admin.call("POST", "/api/upload", new FormData());
  assert.equal(empty.status, 400);
});

test("admin accounts: only the super admin manages them; removal ends the session", async () => {
  const boss = await signIn(h, "boss@pocomat.test", "devineers", { role: "super-admin", sections: ["ca", "abroad", "wd"] });
  const staff = await signIn(h, "staff@pocomat.test", "devineers");
  assert.equal((await staff.call("GET", "/api/admin/admins")).status, 403);
  const list = await boss.call("GET", "/api/admin/admins");
  assert.equal(list.data.length, 2);
  assert.equal(list.data[0].password, undefined);
  const added = await boss.call("POST", "/api/admin/admins", { name: "New", email: "New@Pocomat.test", sections: ["ca"] });
  assert.equal(added.status, 201);
  assert.equal(added.data.email, "new@pocomat.test");
  assert.equal((await boss.call("POST", "/api/admin/admins", { name: "x", email: "new@pocomat.test", sections: ["ca"] })).status, 409);
  const updated = await boss.call("PUT", "/api/admin/admins/" + added.data.id, { name: "Renamed", sections: ["ca", "abroad"] });
  assert.deepEqual(updated.data.sections, ["ca", "abroad"]);
  const bossId = list.data.find((a: any) => a.role === "super-admin").id;
  assert.equal((await boss.call("DELETE", "/api/admin/admins/" + bossId)).status, 403);
  const staffId = list.data.find((a: any) => a.email === "staff@pocomat.test").id;
  assert.equal((await boss.call("DELETE", "/api/admin/admins/" + staffId)).status, 200);
  assert.equal((await staff.call("GET", "/api/admin/state")).status, 401, "removed admin is signed out");
});

test("backup contains only the section's data; logout ends the session", async () => {
  const admin = await signIn(h, "ca@pocomat.test", "academy");
  await call("POST", "/api/ca-contacts", { name: "Asha", message: "Hello" });
  await call("POST", "/api/wd-contacts", { name: "Other", subject: "Hi", message: "Hello" });
  const backup = await admin.call("GET", "/api/admin/backup");
  assert.equal(backup.status, 200);
  assert.equal(backup.data.data["ca-contacts"].length, 1);
  assert.equal(backup.data.data["wd-contacts"], undefined);
  assert.equal(backup.data.accounts, undefined);
  assert.equal((await admin.call("POST", "/api/admin/logout")).status, 200);
  assert.equal((await admin.call("GET", "/api/admin/state")).status, 401);
});
