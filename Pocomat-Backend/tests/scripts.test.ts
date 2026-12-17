// The command-line scripts: npm run admin:setup and npm run import:legacy.
import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { startHarness, type Harness } from "./helpers.js";

let h: Harness;
before(async () => (h = await startHarness()));
beforeEach(() => h.reset());
after(() => h.stop());

test("admin:setup makes the first admin a super admin, later ones normal admins", async () => {
  const { saveAdmin } = await import("../src/scripts/setup-admin.js");
  const first = await saveAdmin("Owner@Pocomat.test", "Owner", ["academy"]);
  assert.equal(first.role, "super-admin");
  assert.deepEqual([...first.sections], ["ca", "abroad", "wd"]);
  const second = await saveAdmin("staff@pocomat.test", "", ["study", "devineers"]);
  assert.equal(second.role, "admin");
  assert.equal(second.name, "staff");
  assert.deepEqual([...second.sections], ["abroad", "wd"]);
  const again = await saveAdmin("staff@pocomat.test", "Staff", ["academy"]);
  assert.deepEqual([...again.sections], ["ca"]);
  await assert.rejects(() => saveAdmin("bad", "x", ["academy"]));
  await assert.rejects(() => saveAdmin("ok@pocomat.test", "x", ["nope" as any]));
});

test("import:legacy brings old JSON data into MongoDB, and running it twice adds nothing", async () => {
  const folder = await mkdtemp(path.join(tmpdir(), "pocomat-legacy-"));
  const { catalogue } = await import("../src/routes/admin.js");
  const page = catalogue[0];
  await writeFile(
    path.join(folder, "admin.json"),
    JSON.stringify({ accounts: [{ email: "owner@pocomat.test", sections: ["academy", "study", "devineers"] }, { email: "ca@pocomat.test", sections: ["academy"] }] }),
  );
  await writeFile(
    path.join(folder, "content.json"),
    JSON.stringify({
      revision: 3,
      pages: { [page.path]: { title: "Old title", fields: { [page.fields[0].id]: "Old text" } } },
      collections: {
        "devineers:team": { managed: true, items: [{ id: "1", title: "Ashim", description: "Branch Chief", image: "/a.jpg", status: "published" }] },
        "academy:news": { managed: true, items: [{ id: "2", title: "Notice", description: "Exam", category: "Exam", date: "2026-07-23", status: "draft" }] },
        "study:news": { managed: false, items: [{ id: "3", title: "Not managed", status: "published" }] },
      },
      certificates: [{ id: "c", certificateNumber: "pca-7", studentName: "Sita", course: "Diploma", issuedAt: "2026-01-01", active: false }],
      certificatesInitialized: true,
      media: [{ id: "m", name: "logo.png", url: "/uploads/m.png", type: "image/png", bytes: 10, section: "academy" }],
      audit: [{ at: "2026-01-01T00:00:00.000Z", email: "owner@pocomat.test", section: "academy", action: "Saved" }],
    }),
  );
  await writeFile(
    path.join(folder, "requests.json"),
    JSON.stringify([
      { id: "r1", kind: "academy-enrollment", createdAt: "2026-02-01T10:00:00.000Z", status: "new", payload: { fullName: "Gita", email: "g@x.co", phone: "9800000000", address: "Pokhara", qualification: "SEE / SLC", course: "Accounting Courses", preferredTime: "Day", guardian: "Hari" } },
      { id: "r2", kind: "quote", createdAt: "2026-02-02T10:00:00.000Z", status: "resolved", payload: { fullName: "Client", email: "c@x.co", phone: "9800000001", service: "Web Development", budget: "Not sure yet", timeline: "1-2 weeks", details: "Shop" } },
      { id: "r3", kind: "study-eligibility", createdAt: "2026-02-03T10:00:00.000Z", payload: { fullName: "Asha", email: "a@x.co", phone: "9800000002", qualification: "Bachelors", gpa: "3", completionYear: "2024", destination: "UK", takenTest: "No", consent: "on" } },
    ]),
  );
  try {
    const { importLegacy } = await import("../src/scripts/import-legacy.js");
    const report = await importLegacy(folder);
    assert.deepEqual(report, { admins: 2, pages: 1, media: 1, activity: 1, certificates: 1, "devineers:team": 1, "academy:news": 1, requests: 3 });
    assert.deepEqual(await importLegacy(folder), {}, "second run imports nothing");

    const { Admin, CACertificate } = await import("../src/models/people.js");
    assert.equal((await Admin.findOne({ email: "owner@pocomat.test" }))!.role, "super-admin");
    assert.deepEqual([...(await Admin.findOne({ email: "ca@pocomat.test" }))!.sections], ["ca"]);
    const cert = await CACertificate.findOne({ certificateCode: "PCA-7" });
    assert.equal(cert!.status, "Revoked");
    const { WDTeamMember, CANews, TeamRole } = await import("../src/models/content.js");
    const importedMember = (await WDTeamMember.findOne())!;
    assert.equal(importedMember.role, "Branch Chief");
    assert.ok(importedMember.roleId, "import:legacy assigns roleId to imported team members");
    const assignedRole = await TeamRole.findById(importedMember.roleId);
    assert.equal(assignedRole!.title, "Branch Chief");
    assert.equal((await CANews.findOne())!.status, "draft");
    const { CAEnrollment, WDQuote, AbroadApplication } = await import("../src/models/requests.js");
    const enrollment = await CAEnrollment.findOne();
    assert.equal(enrollment!.guardianName, "Hari");
    assert.equal(enrollment!.createdAt.toISOString(), "2026-02-01T10:00:00.000Z", "original date kept");
    assert.equal((await WDQuote.findOne())!.read, true, "resolved requests are marked read");
    assert.equal((await AbroadApplication.findOne())!.agreeToContact, true);
    const { CmsPage } = await import("../src/models/cms.js");
    assert.equal((await CmsPage.findOne({ path: page.path }))!.title, "Old title");
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});

test("import:legacy assigns roles to new team members without overwriting existing roleId", async () => {
  const folder = await mkdtemp(path.join(tmpdir(), "pocomat-legacy-roleid-"));
  const { TeamGroup, TeamRole, WDTeamMember } = await import("../src/models/content.js");
  const customGroup = await TeamGroup.create({ name: "Custom Group", order: 1, layout: "grid", visible: true });
  await TeamGroup.create({ name: "Leadership", order: 2, layout: "spotlight", visible: true });
  const customRole = await TeamRole.create({ title: "Custom Role", group: customGroup._id, rank: 1 });
  const existing = await WDTeamMember.create({
    name: "Existing Member",
    role: "Developer",
    roleId: customRole._id,
    status: "published",
  });

  await writeFile(
    path.join(folder, "content.json"),
    JSON.stringify({
      collections: {
        "devineers:team": {
          managed: true,
          items: [
            { id: "1", title: "Existing Member", description: "Developer", status: "published" },
            { id: "2", title: "New Legacy Member", description: "CTO", status: "published" },
          ],
        },
      },
    }),
  );

  try {
    const { importLegacy } = await import("../src/scripts/import-legacy.js");
    const report = await importLegacy(folder);
    assert.equal(report["devineers:team"], 1);

    const refreshedExisting = await WDTeamMember.findById(existing._id).lean<any>();
    assert.equal(String(refreshedExisting.roleId), String(customRole._id), "existing roleId must not be overwritten");

    const imported = await WDTeamMember.findOne({ name: "New Legacy Member" }).lean<any>();
    assert.ok(imported?.roleId, "newly imported member gets a roleId");
    const newRole = await TeamRole.findById(imported.roleId).lean<any>();
    assert.equal(newRole.title, "CTO");
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
});
