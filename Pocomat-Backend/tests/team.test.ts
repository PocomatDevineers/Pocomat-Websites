// Team photos: copying the designed team into the list, and deleting
// old photos from Cloudinary when they are replaced or their member is deleted.
import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { signIn, startHarness, type Harness } from "./helpers.js";

let h: Harness;
before(async () => {
  h = await startHarness();
});
beforeEach(() => h.reset());
after(() => h.stop());

const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.alloc(64, 1)]);
const original = JSON.parse(readFileSync(new URL("../content/team.json", import.meta.url), "utf8"));
const deletes = () => h.uploads.filter((u) => u.url.endsWith("/image/destroy"));

test("copy the original team once; only Devineers admins can", async () => {
  const academy = await signIn(h, "ca@pocomat.test", "academy");
  assert.equal((await academy.call("POST", "/api/wd-team/import-original")).status, 403);
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const copied = await admin.call("POST", "/api/wd-team/import-original");
  assert.equal(copied.status, 201, JSON.stringify(copied.data));
  assert.equal(copied.data.length, original.length);
  const team = (await admin.call("GET", "/api/wd-team")).data;
  assert.deepEqual(
    team.map((m: any) => [m.name, m.image, m.order]),
    original.map((m: any) => [m.name, m.image, m.order]),
    "same members, photos and order as the website design",
  );
  assert.equal((await admin.call("POST", "/api/wd-team/import-original")).status, 409, "only when the list is empty");
});

test("replacing a photo deletes the old one from Cloudinary; a shared photo is kept", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const upload = async (name: string) =>
    (await admin.call("POST", "/api/admin/media", png, { "content-type": "image/png", "x-file-name": name })).data;
  const first = await upload("first.png"), second = await upload("second.png");
  const member = (await admin.call("POST", "/api/wd-team", { name: "Ram", role: "Developer", image: first.url })).data;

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
  const builtIn = (await admin.call("POST", "/api/wd-team", { name: "Sita", role: "SEO", image: "/assets/reference/x.jpg" })).data;
  await admin.call("PUT", "/api/wd-team/" + builtIn._id, { image: "" });
  assert.equal(deletes().length, 1);
});

test("a photo used in the page editor is not deleted", async () => {
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  const photo = (await admin.call("POST", "/api/admin/media", png, { "content-type": "image/png", "x-file-name": "p.png" })).data;
  const { CmsPage } = await import("../src/models/cms.js");
  await CmsPage.create({ path: "/pocomatdevineers-team", fields: [{ id: "img:0:src", value: photo.url }] });
  const member = (await admin.call("POST", "/api/wd-team", { name: "Hari", role: "Designer", image: photo.url })).data;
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
  const team = (await admin.call("POST", "/api/wd-team/import-original")).data;
  assert.equal(team[0].image, "/uploads/new-ashim.jpg");
  assert.equal(team[0].role, "Managing Director");
  assert.equal(team[0].name, original[0].name);
  assert.equal(team[1].name, "Manu Gurung");
  assert.equal(team[1].image, original[1].image);
});
