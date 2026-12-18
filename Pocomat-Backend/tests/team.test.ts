// Team photos, hierarchy CRUD, reference integrity, sorting, and migration.
import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { client, signIn, startHarness, type Harness } from "./helpers.js";

let h: Harness;
before(async () => {
  h = await startHarness();
});
beforeEach(() => h.reset());
after(() => h.stop());

const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.alloc(64, 1)]);
const original = JSON.parse(readFileSync(new URL("../content/team.json", import.meta.url), "utf8"));
const deletes = () => h.uploads.filter((u) => u.url.endsWith("/image/destroy"));

async function seedRole(admin: Awaited<ReturnType<typeof signIn>>, groupName = "Developer", title = "Developer") {
  const grp = (await admin.call("POST", "/api/wd-team-groups", { name: groupName, order: 1 })).data;
  const role = (await admin.call("POST", "/api/wd-team-roles", { title, group: grp._id, rank: 1 })).data;
  return { grp, role };
}

test("copy the original team once; only Devineers admins can", async () => {
  const academy = await signIn(h, "ca@pocomat.test", "academy");
  assert.equal((await academy.call("POST", "/api/wd-team/import-original")).status, 403);
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const copied = await admin.call("POST", "/api/wd-team/import-original");
  assert.equal(copied.status, 201, JSON.stringify(copied.data));
  assert.equal(copied.data.length, original.length);
  const team = (await admin.call("GET", "/api/wd-team?all=true")).data;
  assert.equal(team.length, original.length);
  assert.ok(team.every((m: any) => m.roleId), "imported members are linked to TeamRole");
  const byName = new Map(team.map((m: any) => [m.name, m]));
  for (const orig of original) {
    const imported: any = byName.get(orig.name);
    assert.ok(imported, `missing ${orig.name}`);
    assert.equal(imported.image, orig.image);
    assert.equal(imported.order, orig.order);
  }
  assert.equal((await admin.call("POST", "/api/wd-team/import-original")).status, 409, "only when the list is empty");
});

test("replacing a photo deletes the old one from Cloudinary; a shared photo is kept", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const { role } = await seedRole(admin);
  const upload = async (name: string) =>
    (await admin.call("POST", "/api/admin/media", png, { "content-type": "image/png", "x-file-name": name })).data;
  const first = await upload("first.png"), second = await upload("second.png");
  const member = (await admin.call("POST", "/api/wd-team", { name: "Ram", roleId: role._id, image: first.url })).data;

  // Replace the photo: the first photo is no longer used, so it is deleted.
  const changed = await admin.call("PUT", "/api/wd-team/" + member._id, { image: second.url });
  assert.equal(changed.status, 200);
  assert.equal(deletes().length, 1);
  assert.match(deletes()[0].body, /name="public_id"\r\n\r\nPocomat Web Devineers\/\d+-first/);
  let media = (await admin.call("GET", "/api/admin/state")).data.media.map((m: any) => m.url);
  assert.deepEqual(media, [second.url], "removed from the media library too");

  // The second photo is also used by a portfolio item, so deleting the member keeps it.
  const item = await admin.call("POST", "/api/wd-portfolio", { title: "Shop", category: "Websites", image: second.url });
  assert.equal(item.status, 201, JSON.stringify(item.data));
  assert.equal((await admin.call("DELETE", "/api/wd-team/" + member._id)).status, 200);
  assert.equal(deletes().length, 1, "still used, so not deleted");
  media = (await admin.call("GET", "/api/admin/state")).data.media.map((m: any) => m.url);
  assert.deepEqual(media, [second.url]);

  // Photos that were never uploaded (built into the website) are never touched.
  const builtIn = (await admin.call("POST", "/api/wd-team", { name: "Sita", roleId: role._id, image: "/assets/reference/x.jpg" })).data;
  await admin.call("PUT", "/api/wd-team/" + builtIn._id, { image: "" });
  assert.equal(deletes().length, 1);
});

test("a photo used in the page editor is not deleted", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const { role } = await seedRole(admin, "Design & Creative", "Designer");
  const photo = (await admin.call("POST", "/api/admin/media", png, { "content-type": "image/png", "x-file-name": "p.png" })).data;
  const { CmsPage } = await import("../src/models/cms.js");
  await CmsPage.create({ path: "/pocomatdevineers-team", fields: [{ id: "img:0:src", value: photo.url }] });
  const member = (await admin.call("POST", "/api/wd-team", { name: "Hari", roleId: role._id, image: photo.url })).data;
  await admin.call("DELETE", "/api/wd-team/" + member._id);
  assert.equal(deletes().length, 0);
});

test("the copy keeps photo and text changes already made in the page editor", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const { CmsPage } = await import("../src/models/cms.js");
  await CmsPage.create({
    path: "/pocomatdevineers-team",
    fields: [
      { id: "img:0:src", value: "/uploads/new-ashim.jpg" }, // first card's photo
      { id: "h3:1:text", value: "Manu Gurung" }, // second card's name
      { id: "p:1:text", value: "Managing Director" }, // first card's role
      { id: "p:0:text", value: "Intro text, not a member" }, // page intro: ignored
    ],
  });
  await admin.call("POST", "/api/wd-team/import-original");
  const team = (await admin.call("GET", "/api/wd-team?all=true")).data;
  const ashim = team.find((m: any) => m.name === original[0].name);
  const manu = team.find((m: any) => m.name === "Manu Gurung");
  assert.equal(ashim.image, "/uploads/new-ashim.jpg");
  assert.equal(ashim.role, "Managing Director");
  assert.ok(manu);
  assert.equal(manu.image, original[1].image);
});

test("hierarchy reference validation, delete guards, case-insensitive role uniqueness, and sorting", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const fakeId = "507f1f77bcf86cd799439011";

  // Missing referenced IDs are rejected.
  assert.equal(
    (await admin.call("POST", "/api/wd-team-roles", { title: "CEO", group: fakeId, rank: 1 })).status,
    400,
  );
  assert.equal(
    (await admin.call("POST", "/api/wd-team", { name: "Ada", roleId: fakeId })).status,
    400,
  );

  const gLead = (await admin.call("POST", "/api/wd-team-groups", { name: "Leadership", order: 1, layout: "spotlight", visible: true })).data;
  const gDev = (await admin.call("POST", "/api/wd-team-groups", { name: "Developer", order: 2, layout: "grid", visible: true })).data;
  const gHidden = (await admin.call("POST", "/api/wd-team-groups", { name: "Hidden", order: 3, visible: false })).data;
  const gEmpty = (await admin.call("POST", "/api/wd-team-groups", { name: "Empty", order: 4, visible: true })).data;

  const rCeo = (await admin.call("POST", "/api/wd-team-roles", { title: "CEO", group: gLead._id, rank: 1 })).data;
  const rCto = (await admin.call("POST", "/api/wd-team-roles", { title: "CTO", group: gLead._id, rank: 2 })).data;
  // Same role title (case-insensitive) blocked within same group, allowed in a different group.
  assert.equal((await admin.call("POST", "/api/wd-team-roles", { title: "ceo", group: gLead._id, rank: 3 })).status, 409);
  const rDevLead = (await admin.call("POST", "/api/wd-team-roles", { title: "ceo", group: gDev._id, rank: 1 })).data;
  const rHidden = (await admin.call("POST", "/api/wd-team-roles", { title: "Secret", group: gHidden._id, rank: 1 })).data;

  // Delete guards block deleting a group with roles or a role with members.
  assert.equal((await admin.call("DELETE", `/api/wd-team-groups/${gLead._id}`)).status, 409);
  assert.equal((await admin.call("DELETE", `/api/wd-team-groups/${gEmpty._id}`)).status, 200);

  const mCto = (await admin.call("POST", "/api/wd-team", { name: "Bina", roleId: rCto._id, featured: true })).data;
  const mCeo = (await admin.call("POST", "/api/wd-team", { name: "Aarav", roleId: rCeo._id })).data;
  const mOverride = (await admin.call("POST", "/api/wd-team", { name: "Zed", roleId: rCto._id, order: 0 })).data;
  const mFirst = (await admin.call("POST", "/api/wd-team", { name: "Sujal", roleId: rCto._id, order: 1 })).data;
  const mSecond = (await admin.call("POST", "/api/wd-team", { name: "Ankit", roleId: rCto._id, order: 2 })).data;
  const mDraft = (await admin.call("POST", "/api/wd-team", { name: "DraftPerson", roleId: rDevLead._id, status: "draft" })).data;
  await admin.call("POST", "/api/wd-team", { name: "HiddenGroupPerson", roleId: rHidden._id });

  assert.equal((await admin.call("DELETE", `/api/wd-team-roles/${rCto._id}`)).status, 409);

  // Unauthenticated caller cannot fetch drafts via ?all=true.
  assert.equal((await client(h)("GET", "/api/wd-team?all=true")).status, 401);
  assert.ok(mDraft._id);

  // Public GET /api/wd-team: positive manual order -> role.rank -> createdAt; 0 is no override.
  const pub = await client(h)("GET", "/api/wd-team");
  assert.equal(pub.status, 200);
  assert.deepEqual(pub.data.groups.map((g: any) => g.name), ["Leadership"]);
  assert.equal(pub.data.groups[0].layout, "spotlight");
  assert.deepEqual(
    pub.data.groups[0].members.map((m: any) => m.name),
    ["Sujal", "Ankit", "Aarav", "Bina", "Zed"],
  );
  assert.equal(mCto.featured, true);
  assert.equal(mCeo.order, undefined);
  assert.equal(mOverride.order, 0);
  assert.equal(mFirst.order, 1);
  assert.equal(mSecond.order, 2);
});

test("team members save and return detailed bio, skills, and social links", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const { role } = await seedRole(admin, "Senior & Leads", "Full-Stack Developer");
  const payload = {
    name: "Sita Gurung",
    roleId: role._id,
    specialization: "Next.js & Node.js",
    experience: "4+ Years",
    bio: "Builds fast web apps and mentors junior developers.",
    skills: ["TypeScript", "React", "MongoDB"],
    linkedin: "https://linkedin.com/in/sitagurung",
    instagram: "https://instagram.com/sitagurung",
    github: "https://github.com/sitagurung",
    website: "https://sitagurung.dev",
    email: "sita@pocomat.com",
    featured: true,
    status: "published",
  };
  const created = await admin.call("POST", "/api/wd-team", payload);
  assert.equal(created.status, 201, JSON.stringify(created.data));
  const publicList = await client(h)("GET", "/api/wd-team");
  assert.equal(publicList.status, 200);
  assert.equal(publicList.data.groups.length, 1);
  const member = publicList.data.groups[0].members[0];
  assert.equal(member.linkedin, payload.linkedin);
  assert.equal(member.role, "Full-Stack Developer");
  assert.equal(member.github, payload.github);
  assert.equal(member.website, payload.website);
  assert.equal(member.email, payload.email);
  assert.equal(member.experience, payload.experience);
  assert.equal(member.bio, payload.bio);
  assert.equal(member.featured, true);
  assert.deepEqual(member.skills, payload.skills);
});

test("migrateTeam dry-run flags warnings and real run is idempotent without deleting old fields", async () => {
  const { TeamGroup, TeamRole, WDTeamMember } = await import("../src/models/content.js");
  const { migrateTeam } = await import("../src/scripts/migrate-team.js");

  await WDTeamMember.collection.insertMany([
    { name: "Ashim", role: "CEO", tier: "", status: "published", createdAt: new Date() },
    { name: "NoRole", role: "", tier: "", status: "published", createdAt: new Date() },
    { name: "Misc", role: "Office Helper", tier: "", status: "published", createdAt: new Date() },
    { name: "DevA", role: "Developer", tier: "Developer", status: "published", createdAt: new Date() },
    { name: "DevB", role: "Developer", tier: "Leadership", status: "published", createdAt: new Date() },
  ]);

  const dry = await migrateTeam({ dryRun: true });
  assert.equal(dry.dryRun, true);
  assert.equal(await TeamGroup.countDocuments(), 0, "dry run writes no groups");
  assert.equal(await TeamRole.countDocuments(), 0, "dry run writes no roles");
  assert.equal(dry.warnings.emptyRole.length, 1);
  assert.equal(dry.warnings.emptyRole[0].name, "NoRole");
  assert.equal(dry.warnings.fallbackSupportDesk.length, 2);
  assert.equal(dry.warnings.conflictingRoles.length, 1);
  assert.equal(dry.warnings.conflictingRoles[0].title, "developer");

  const first = await migrateTeam();
  assert.equal(first.groupsCreated.length, 6);
  const ashim = await WDTeamMember.findOne({ name: "Ashim" }).lean<any>();
  assert.ok(ashim.roleId);
  assert.equal(ashim.role, "CEO", "old role string preserved");
  assert.equal(ashim.status, "published", "old status preserved");

  const second = await migrateTeam();
  assert.equal(second.groupsCreated.length, 0);
  assert.equal(second.rolesCreated.length, 0);
  assert.ok(second.memberships.every((m) => m.skipped));
});

test("members without a valid roleId are hidden from public API, marked null in admin, and survive old-admin edits", async () => {
  const { WDTeamMember } = await import("../src/models/content.js");
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const academy = await signIn(h, "ca@pocomat.test", "academy");
  const { role } = await seedRole(admin, "Developer", "Developer");

  const valid = (await admin.call("POST", "/api/wd-team", { name: "Valid Dev", roleId: role._id, status: "published" })).data;
  const noRole = await WDTeamMember.collection.insertOne({
    name: "No Role Member",
    role: "Legacy Role",
    status: "published",
    createdAt: new Date(),
  });
  const badRef = await WDTeamMember.collection.insertOne({
    name: "Broken Ref Member",
    role: "Ghost Role",
    roleId: new (await import("mongoose")).default.Types.ObjectId(),
    status: "published",
    createdAt: new Date(),
  });

  // Unauthenticated and wrong-section requests to ?all=true are rejected.
  assert.equal((await client(h)("GET", "/api/wd-team?all=true")).status, 401);
  assert.equal((await academy.call("GET", "/api/wd-team?all=true")).status, 403);

  // Public API hides members without a valid roleId.
  const pub = await client(h)("GET", "/api/wd-team");
  assert.equal(pub.status, 200);
  assert.equal(pub.data.groups.length, 1);
  assert.deepEqual(pub.data.groups[0].members.map((m: any) => m.name), ["Valid Dev"]);

  // Admin API returns all members with roleInfo: null when roleId is missing or invalid.
  const all = (await admin.call("GET", "/api/wd-team?all=true")).data;
  assert.equal(all.length, 3);
  const byId = new Map(all.map((m: any) => [String(m._id), m]));
  assert.equal((byId.get(String(noRole.insertedId)) as any).roleInfo, null);
  assert.equal((byId.get(String(badRef.insertedId)) as any).roleInfo, null);
  assert.equal((byId.get(String(valid._id)) as any).roleInfo.title, "Developer");

  // Simulate an old-admin partial update (only legacy fields, no roleId in update): roleId stays intact.
  await WDTeamMember.collection.updateOne(
    { _id: new (await import("mongoose")).default.Types.ObjectId(valid._id) },
    { $set: { name: "Valid Dev Updated", linkedin: "https://linkedin.com/in/valid" } },
  );
  const afterOldEdit = await WDTeamMember.findById(valid._id).lean<any>();
  assert.equal(String(afterOldEdit.roleId), String(role._id));
  assert.equal(afterOldEdit.name, "Valid Dev Updated");
});

test("renaming Support Desk Team, reordering groups, and changing a role rank survives migrateTeam and both imports", async () => {
  const { mkdtemp, rm, writeFile } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const path = await import("node:path");
  const { TeamGroup, TeamRole, WDTeamMember } = await import("../src/models/content.js");
  const { migrateTeam } = await import("../src/scripts/migrate-team.js");
  const { importLegacy } = await import("../src/scripts/import-legacy.js");

  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  await WDTeamMember.collection.insertMany([
    { name: "Ashim Shrestha", role: "Branch Chief", tier: "", status: "published", createdAt: new Date() },
    { name: "Office Helper", role: "Office Helper", tier: "", status: "published", createdAt: new Date() },
  ]);

  await migrateTeam();
  const initialGroupsCount = await TeamGroup.countDocuments();
  const initialRolesCount = await TeamRole.countDocuments();
  assert.equal(initialGroupsCount, 6);

  const supportGroup = await TeamGroup.findOne({ name: "Support Desk Team" }).lean<any>();
  const leadershipGroup = await TeamGroup.findOne({ name: "Leadership" }).lean<any>();
  const devGroup = await TeamGroup.findOne({ name: "Developer" }).lean<any>();
  const chiefRole = await TeamRole.findOne({ title: "Branch Chief" }).lean<any>();
  const helperRole = await TeamRole.findOne({ title: "Office Helper" }).lean<any>();
  assert.ok(supportGroup && leadershipGroup && devGroup && chiefRole && helperRole);

  // Admin renames "Support Desk Team", reorders groups, and edits a role's rank.
  assert.equal(
    (await admin.call("PUT", `/api/wd-team-groups/${supportGroup._id}`, { name: "Operations & Support", order: 1 })).status,
    200,
  );
  assert.equal(
    (await admin.call("PUT", `/api/wd-team-groups/${leadershipGroup._id}`, { order: 6 })).status,
    200,
  );
  assert.equal(
    (await admin.call("PUT", `/api/wd-team-groups/${devGroup._id}`, { order: 2 })).status,
    200,
  );
  assert.equal(
    (await admin.call("PUT", `/api/wd-team-roles/${chiefRole._id}`, { rank: 9 })).status,
    200,
  );

  // Run migrateTeam again: no duplicates and edits preserved.
  const rerun = await migrateTeam();
  assert.equal(rerun.groupsCreated.length, 0);
  assert.equal(rerun.rolesCreated.length, 0);

  // Run import-legacy with: existing member, matching existing role ("Office Helper"),
  // new role in renamed group ("Desk Coordinator" -> should stay unassigned + warn),
  // and new role in reordered "Developer" group ("Backend Developer" -> matches by name).
  const folder = await mkdtemp(path.join(tmpdir(), "pocomat-rerun-imports-"));
  await writeFile(
    path.join(folder, "content.json"),
    JSON.stringify({
      collections: {
        "devineers:team": {
          managed: true,
          items: [
            { id: "1", title: "Ashim Shrestha", description: "Branch Chief", status: "published" },
            { id: "2", title: "Second Helper", description: "Office Helper", status: "published" },
            { id: "3", title: "Unmatched Coordinator", description: "Desk Coordinator", status: "published" },
            { id: "4", title: "Backend Dev", description: "Backend Developer", status: "published" },
          ],
        },
      },
    }),
  );
  const warnings: string[] = [];
  const origWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.map(String).join(" "));
  };
  try {
    await importLegacy(folder);
  } finally {
    console.warn = origWarn;
    await rm(folder, { recursive: true, force: true });
  }

  // import-original refuses duplicate import when members exist.
  assert.equal((await admin.call("POST", "/api/wd-team/import-original")).status, 409);

  // Group count, renames, and reordered orders are preserved.
  assert.equal(await TeamGroup.countDocuments(), initialGroupsCount, "no duplicate groups created");
  assert.equal(await TeamGroup.findOne({ name: "Support Desk Team" }), null, "renamed group was not re-created");
  const renamedGroup = await TeamGroup.findById(supportGroup._id).lean<any>();
  const reorderedLeadership = await TeamGroup.findById(leadershipGroup._id).lean<any>();
  const reorderedDev = await TeamGroup.findById(devGroup._id).lean<any>();
  assert.equal(renamedGroup.name, "Operations & Support");
  assert.equal(renamedGroup.order, 1);
  assert.equal(reorderedLeadership.order, 6);
  assert.equal(reorderedDev.order, 2);

  // Only "Backend Developer" (for existing "Developer" group) is newly created; no duplicate roles.
  assert.equal(await TeamRole.countDocuments(), initialRolesCount + 1);
  const updatedRole = await TeamRole.findById(chiefRole._id).lean<any>();
  assert.equal(updatedRole.rank, 9, "edited role rank is kept");

  // Matching existing role ("Office Helper") links to the existing TeamRole inside the renamed group.
  const secondHelper = await WDTeamMember.findOne({ name: "Second Helper" }).lean<any>();
  assert.equal(String(secondHelper.roleId), String(helperRole._id));

  // Member whose expected group was renamed and has no matching role stays unassigned and logs warning.
  const unmatched = await WDTeamMember.findOne({ name: "Unmatched Coordinator" }).lean<any>();
  assert.equal(unmatched.roleId, undefined, "roleId left unset when group missing and no role matches");
  assert.ok(
    warnings.some((w) => w.includes("Unmatched Coordinator")),
    "warning logged with member name",
  );

  // Member whose group ("Developer") was reordered still matches by name.
  const backendDev = await WDTeamMember.findOne({ name: "Backend Dev" }).lean<any>();
  assert.ok(backendDev?.roleId);
  const backendRole = await TeamRole.findById(backendDev.roleId).lean<any>();
  assert.equal(String(backendRole.group), String(devGroup._id));
});
