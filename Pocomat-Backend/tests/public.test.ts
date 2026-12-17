// What a website visitor can do: submit forms, read published content and
// verify certificates. Also checks that private data is not readable.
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

const person = { fullName: "Test Student", email: "student@example.com", phone: "9800000000" };
const enrollment = {
  ...person,
  address: "Pokhara",
  qualification: "Bachelor's",
  preferredTime: "Morning",
  guardianName: "",
  notes: "",
};
// One valid submission for every public form, with the endpoint it goes to.
const forms: [string, Record<string, unknown>][] = [
  ["/api/wd-contacts", { name: "Test Student", email: "a@b.co", phone: "", subject: "Course inquiry", message: "Please share the schedule." }],
  ["/api/ca-contacts", { name: "Test Student", email: "", phone: "9800000000", message: "Hello academy" }],
  ["/api/wd-enrollments", { ...enrollment, course: "Web Development" }],
  ["/api/ca-enrollments", { ...enrollment, course: "Accounting Courses" }],
  ["/api/wd-quotes", { ...person, service: "UI/UX Design", budget: "Not sure yet", timeline: "1-2 weeks", details: "A shop website" }],
  ["/api/abroad-contacts", { name: "Test Student", email: "a@b.co", phone: "9800000000", location: "Pokhara", age: "21", message: "Study in UK" }],
  ["/api/abroad-applications", { ...person, qualification: "Bachelors", gpa: "3.4", completionYear: "2024", destination: "UK", intake: "Feb", englishTest: "Yes", testType: "IELTS", score: "7", agreeToContact: true }],
  ["/api/abroad-seat-bookings", { ...person, location: "Pokhara", preferredBatch: "Morning Batch", course: "Book Consultation", type: "consultation" }],
];

test("every website form saves to MongoDB and returns a reference", async () => {
  const admin = await signIn(h, "owner@pocomat.test", "devineers", { role: "super-admin", sections: ["ca", "abroad", "wd"] });
  for (const [url, body] of forms) {
    const res = await call("POST", url, body);
    assert.equal(res.status, 201, url + " " + JSON.stringify(res.data));
    assert.equal(res.data.success, true);
    assert.match(res.data.reference, /^[a-f0-9]{24}$/);
  }
  // The academy contact form has no subject; a default is stored.
  const academy = await signIn(h, "owner@pocomat.test", "academy", { create: false });
  const contacts = await academy.call("GET", "/api/ca-contacts");
  assert.equal(contacts.data[0].subject, "General enquiry");
  assert.equal(contacts.data[0].read, false);
  const enrollments = await academy.call("GET", "/api/ca-enrollments");
  assert.equal(enrollments.data[0].status, "pending");
  assert.equal(enrollments.data[0].course, "Accounting Courses");
  const bookings = await (await signIn(h, "owner@pocomat.test", "study", { create: false })).call(
    "GET",
    "/api/abroad-seat-bookings?type=consultation",
  );
  assert.equal(bookings.data.length, 1);
  assert.equal(bookings.data[0].preferredBatch, "Morning Batch");
  const quotes = await admin.call("GET", "/api/wd-quotes");
  assert.equal(quotes.data[0].details, "A shop website");
});

test("submissions email the section's admins over SMTP (and only them)", async () => {
  const { Admin } = await import("../src/models/people.js");
  await Admin.create({ name: "Academy", email: "academy@pocomat.test", sections: ["ca"] });
  await Admin.create({ name: "Study", email: "study@pocomat.test", sections: ["abroad"] });
  const res = await call("POST", "/api/ca-enrollments", { ...enrollment, course: "Database Management", notes: "<b>evening</b> please" });
  assert.equal(res.status, 201);
  // Two emails: the alert to the academy admin and the receipt to the visitor.
  const mails = await h.waitForMail(2);
  assert.equal(mails.length, 2);
  const alerts = mails.filter((m) => m.to.includes("academy@pocomat.test"));
  assert.equal(alerts.length, 1);
  assert.deepEqual(alerts[0].to, ["academy@pocomat.test"]);
  assert.ok(!mails.some((m) => m.to.includes("study@pocomat.test")), "other sections' admins get nothing");
  assert.match(alerts[0].text, /Subject: New enrollment - Computer Academy/);
  assert.match(alerts[0].text, /Course: Database Management/);
  // HTML in the visitor's text is escaped in the HTML version of the email.
  assert.match(alerts[0].text, /&lt;b&gt;evening&lt;\/b&gt;/);
  assert.ok(h.smtpLogins.includes("mailer@pocomat.test:smtp-secret"), "SMTP login was used");
});

test("a form still saves when no admin exists to alert", async () => {
  const res = await call("POST", "/api/wd-contacts", forms[0][1]);
  assert.equal(res.status, 201);
  await new Promise((r) => setTimeout(r, 200));
  // Only the visitor's receipt is sent; there is no admin to alert.
  assert.deepEqual(h.mails.map((m) => m.to), [["a@b.co"]]);
});

test("the visitor gets a receipt with the reference and a status link, but none of their own text", async () => {
  const res = await call("POST", "/api/wd-quotes", { ...forms[4][1], fullName: "Spam <a href=x>Click</a>", details: "Buy cheap things at spam.example" });
  assert.equal(res.status, 201);
  const [mail] = await h.waitForMail(1);
  assert.deepEqual(mail.to, ["student@example.com"]);
  assert.match(mail.text, /Subject: We received your quote request - Web Devineers/);
  assert.ok(mail.text.includes("Reference: " + res.data.reference));
  assert.ok(mail.text.includes("https://pocomat.com/application-status?ref=" + res.data.reference));
  // Anyone can type any email address, so the receipt must not carry what they typed.
  assert.ok(!mail.text.includes("Spam"), "name is not in the receipt");
  assert.ok(!mail.text.includes("spam.example"), "message is not in the receipt");
});

test("no receipt is sent when the visitor gave no email address", async () => {
  const res = await call("POST", "/api/ca-contacts", forms[1][1]);
  assert.equal(res.status, 201);
  await new Promise((r) => setTimeout(r, 200));
  assert.equal(h.mails.length, 0);
});

test("invalid fields, unknown fields and smuggled status values are refused", async () => {
  const bad = await call("POST", "/api/wd-enrollments", { ...enrollment, email: "nope", course: "Cooking" });
  assert.equal(bad.status, 400);
  assert.equal(bad.data.errors.email, "Please enter a valid email address.");
  assert.ok(bad.data.errors.course);
  const smuggled = await call("POST", "/api/ca-enrollments", { ...enrollment, course: "Accounting Courses", status: "accepted" });
  assert.equal(smuggled.status, 400, "status cannot be set by a visitor");
  const missing = await call("POST", "/api/abroad-contacts", { name: "A" });
  assert.equal(missing.status, 400);
  const consent = await call("POST", "/api/abroad-applications", { ...forms[6][1], agreeToContact: false });
  assert.equal(consent.status, 400);
  const test = await call("POST", "/api/abroad-applications", { ...forms[6][1], testType: "" });
  assert.equal(test.data.errors.testType, "Select your English test.");
  const { CAEnrollment } = await import("../src/models/requests.js");
  assert.equal(await CAEnrollment.countDocuments(), 0);
});

test("form submissions and private lists cannot be read without signing in", async () => {
  await call("POST", "/api/wd-contacts", forms[0][1]);
  for (const url of [
    "/api/wd-contacts",
    "/api/ca-enrollments",
    "/api/abroad-applications",
    "/api/abroad-seat-bookings",
    "/api/wd-quotes",
    "/api/ca-students",
    "/api/wd-students",
    "/api/ca-certificates",
  ]) {
    const res = await call("GET", url);
    assert.equal(res.status, 401, url);
  }
  for (const [method, url] of [
    ["POST", "/api/ca-courses"],
    ["PUT", "/api/wd-news/000000000000000000000000"],
    ["DELETE", "/api/wd-team/000000000000000000000000"],
    ["POST", "/api/ca-certificates"],
    ["POST", "/api/upload"],
  ]) {
    const res = await call(method, url, {});
    assert.equal(res.status, 401, method + " " + url);
  }
});

test("public lists show only published content, in hierarchy/API order", async () => {
  const { TeamGroup, TeamRole, WDTeamMember, CANews } = await import("../src/models/content.js");
  const grp = await TeamGroup.create({ name: "Developer", order: 1, layout: "grid", visible: true });
  const role = await TeamRole.create({ title: "Dev", group: grp._id, rank: 1 });
  await WDTeamMember.create([
    { name: "Second", role: "Dev", roleId: role._id, order: 2 },
    { name: "First", role: "Lead", roleId: role._id, order: 1 },
    { name: "Hidden", role: "Draft", roleId: role._id, order: 0, status: "draft" },
  ]);
  // Old documents written by the previous API have no status field at all.
  await CANews.collection.insertOne({ title: "Old notice", description: "From the old API", date: new Date("2025-01-01") });
  await CANews.create({ title: "New notice", description: "Latest", date: new Date("2026-01-01") });
  await CANews.create({ title: "Archived", description: "x", status: "archived" });
  const team = await call("GET", "/api/wd-team");
  assert.equal(team.data.groups.length, 1);
  assert.deepEqual(
    team.data.groups[0].members.map((m: any) => m.name),
    ["First", "Second"],
  );
  const news = await call("GET", "/api/ca-news");
  assert.deepEqual(news.data.map((n: any) => n.title), ["New notice", "Old notice"]);
  const draft = await WDTeamMember.findOne({ name: "Hidden" });
  assert.equal((await call("GET", "/api/wd-team/" + draft!._id)).status, 404);
  assert.equal((await call("GET", "/api/wd-team/not-an-id")).status, 404);
  assert.equal((await call("GET", "/api/wd-team?all=true")).status, 401, "drafts need an admin");
  assert.equal((await call("GET", "/api/wd-team-groups")).status, 401);
  assert.equal((await call("GET", "/api/wd-team-roles")).status, 401);
});

test("certificate verification: verified, revoked, unknown and invalid codes", async () => {
  const { CACertificate } = await import("../src/models/people.js");
  await CACertificate.create({ certificateCode: "PCA-001", studentName: "Sita", course: "Accounting Courses", nepaliDate: "2081-01-01" });
  await CACertificate.create({ certificateCode: "PCA-002", studentName: "Ram", course: "Database Management", nepaliDate: "2081-01-01", status: "Revoked" });
  const ok = await call("GET", "/api/ca-certificates/verify/pca-001");
  assert.equal(ok.status, 200);
  assert.equal(ok.data.verified, true);
  assert.equal(ok.data.certificate.studentName, "Sita");
  assert.equal(ok.data.certificate._id, undefined, "database ids are not exposed");
  const revoked = await call("GET", "/api/ca-certificates/verify/PCA-002");
  assert.equal(revoked.data.verified, false);
  assert.match(revoked.data.message, /revoked/);
  const missing = await call("GET", "/api/ca-certificates/verify/PCA-999");
  assert.equal(missing.status, 404);
  assert.equal(missing.data.verified, false);
  const invalid = await call("GET", "/api/ca-certificates/verify/" + encodeURIComponent("{$ne:1}"));
  assert.equal(invalid.status, 400);
});

test("query filters only accept plain text (no MongoDB operators)", async () => {
  const study = await signIn(h, "study@pocomat.test", "study");
  await call("POST", "/api/abroad-seat-bookings", forms[7][1]);
  const injected = await study.call("GET", "/api/abroad-seat-bookings?type[$ne]=x");
  assert.equal(injected.status, 200);
  assert.equal(injected.data.length, 1, "the operator is ignored, not applied");
});

test("CORS allows the website origins and blocks others", async () => {
  const allowed = await call("GET", "/api/health", undefined, { origin: "http://localhost:5173" });
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers.get("access-control-allow-origin"), "http://localhost:5173");
  assert.equal(allowed.headers.get("access-control-allow-credentials"), "true");
  const production = await call("GET", "/api/health", undefined, { origin: "https://www.pocomat.com" });
  assert.equal(production.status, 200);
  const blocked = await call("GET", "/api/health", undefined, { origin: "https://evil.example" });
  assert.equal(blocked.status, 403);
  const preflight = await call("OPTIONS", "/api/wd-contacts", undefined, {
    origin: "http://localhost:5173",
    "access-control-request-method": "POST",
    "access-control-request-headers": "content-type",
  });
  assert.equal(preflight.status, 204);
});

test("unknown routes, malformed JSON and oversized bodies get clear errors", async () => {
  assert.equal((await call("GET", "/api/nothing")).status, 404);
  const malformed = await fetch(h.base + "/api/wd-contacts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{bad json",
  });
  assert.equal(malformed.status, 400);
  assert.equal((await malformed.json()).message, "Invalid JSON body.");
  const big = await call("POST", "/api/wd-contacts", { ...forms[0][1], message: "x".repeat(300 * 1024) });
  assert.equal(big.status, 413);
});

test("page text edits are published through /api/content", async () => {
  const { CmsPage } = await import("../src/models/cms.js");
  const { catalogue } = await import("../src/routes/admin.js");
  const page = catalogue[0];
  await CmsPage.create({ path: page.path, title: "New title", fields: [{ id: page.fields[0].id, value: "/assets/x.png" }] });
  const res = await call("GET", "/api/content");
  assert.equal(res.status, 200);
  assert.equal(res.data.pages[page.path].title, "New title");
  assert.equal(res.data.pages[page.path].fields[page.fields[0].id], "/assets/x.png");
  assert.equal(res.data.pages[page.path].targets[page.fields[0].id].selector, page.fields[0].selector);
});

test("security headers are set", async () => {
  const res = await call("GET", "/api/health");
  assert.ok(res.headers.get("content-security-policy"));
  assert.equal(res.headers.get("x-powered-by"), null);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
});
