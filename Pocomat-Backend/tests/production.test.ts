// Production mode: missing SMTP or Cloudinary settings give clear errors
// instead of silently doing something else, cookies are Secure, and the
// built website and admin panel are served from ../frontend.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { client, signIn, startHarness } from "./helpers.js";

test("production without Cloudinary: uploads refused with 503, cookie is Secure, builds are served", async () => {
  const frontend = await mkdtemp(path.join(tmpdir(), "pocomat-frontend-"));
  const page = '<!doctype html><html><head><title>x</title></head><body><div id="root"></div></body></html>';
  await mkdir(path.join(frontend, "website/dist"), { recursive: true });
  await mkdir(path.join(frontend, "website/src/seo"), { recursive: true });
  await mkdir(path.join(frontend, "admin/dist/assets"), { recursive: true });
  await writeFile(path.join(frontend, "website/dist/index.html"), page);
  await writeFile(path.join(frontend, "admin/dist/index.html"), page);
  await writeFile(path.join(frontend, "admin/dist/assets/app.js"), "console.log(1)");
  await writeFile(
    path.join(frontend, "website/src/seo/routes.json"),
    JSON.stringify([{ path: "/", title: "Home | POCOMAT" }, { path: "/about", title: "About | POCOMAT" }]),
  );
  const h = await startHarness({ production: true, cloudinary: false, frontendDir: frontend });
  try {
    const call = client(h);
    const admin = await signIn(h, "ca@pocomat.test", "academy");
    assert.match(admin.setCookie, /; Secure/);
    const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.alloc(40, 1)]);
    const upload = await admin.call("POST", "/api/admin/media", png, { "content-type": "image/png" });
    assert.equal(upload.status, 503);
    assert.match(upload.data.message, /Cloudinary/);
    const home = await call("GET", "/about");
    assert.equal(home.status, 200);
    assert.match(home.data, /<title>About \| POCOMAT<\/title>/);
    assert.match(home.data, /rel="canonical" href="https:\/\/pocomat.com\/about"/);
    const missing = await call("GET", "/no-such-page");
    assert.equal(missing.status, 404);
    assert.match(missing.data, /noindex/);
    const adminPage = await call("GET", "/admin-ca/login");
    assert.equal(adminPage.status, 200);
    assert.match(adminPage.data, /POCOMAT Admin/);
    assert.equal((await call("GET", "/admin/assets/app.js")).status, 200);
  } finally {
    await h.stop();
    await rm(frontend, { recursive: true, force: true });
  }
});

test("production without SMTP: sign-in code request is refused with 503, forms still save", async () => {
  const h = await startHarness({ production: true, smtp: false });
  try {
    const call = client(h);
    const { Admin } = await import("../src/models/people.js");
    await Admin.create({ name: "A", email: "a@pocomat.test", sections: ["wd"] });
    const otp = await call("POST", "/api/admin/request-otp", { email: "a@pocomat.test", section: "devineers" });
    assert.equal(otp.status, 503);
    assert.match(otp.data.message, /SMTP/);
    const form = await call("POST", "/api/wd-contacts", { name: "Visitor", subject: "Hi", message: "Hello there" });
    assert.equal(form.status, 201, "a failed alert email does not lose the visitor's message");
  } finally {
    await h.stop();
  }
});

test("SMTP login failure gives a clear 502 instead of a crash", async () => {
  const h = await startHarness();
  try {
    const { loadConfig } = await import("../src/config.js");
    const { createMailer } = await import("../src/lib/email.js");
    const port = Number(new URL(h.base).port); // the API port: an HTTP server, not an SMTP server
    const send = createMailer(loadConfig({ SMTP_HOST: "127.0.0.1", SMTP_PORT: String(port), SMTP_REQUIRE_TLS: "false" }));
    await assert.rejects(() => send({ to: "x@y.z", subject: "s", text: "t" }));
    const { createAuth } = await import("../src/lib/auth.js");
    const { Admin } = await import("../src/models/people.js");
    await Admin.create({ name: "A", email: "a@pocomat.test", sections: ["ca"] });
    const auth = createAuth({ sendMail: send, secure: false, sameSite: "Strict" });
    await assert.rejects(() => auth.request("a@pocomat.test", "academy"), (e: any) => e.status === 502);
  } finally {
    await h.stop();
  }
});
