import test, { after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp } from "../server/dist/app.js";
import { createAccount, createAuth } from "../server/dist/auth.js";
const dir = await mkdtemp(path.join(tmpdir(), "pocomat-admin-test-")),
  authFile = path.join(dir, "admin.json"),
  cmsFile = path.join(dir, "content.json");
await createAccount(authFile, "academy@example.com", ["academy"]);
await createAccount(authFile, "study@example.com", ["study"]);
await createAccount(authFile, "dev@example.com", ["devineers"]);
const codes = new Map();
const server = createApp({
  authFile,
  cmsFile,
  mediaDir: path.join(dir, "uploads"),
  dataFile: path.join(dir, "requests.json"),
  loginLimit: 100,
  rateLimitMax: 100,
  deliverOtp: async (email, code, section) => {
    codes.set(email + section, code);
    return "email";
  },
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const base = `http://127.0.0.1:${server.address().port}`;
after(async () => {
  await new Promise((r) => server.close(r));
  await rm(dir, { recursive: true, force: true });
});
const send = async (url, body, headers = {}, method = "POST") =>
  fetch(base + url, {
    method,
    headers: { "content-type": "application/json", ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
async function signIn(email, section) {
  const requested = await send("/api/admin/request-otp", { email, section });
  assert.equal(requested.status, 200);
  const result = await send("/api/admin/verify-otp", {
    email,
    section,
    code: codes.get(email + section),
  });
  assert.equal(result.status, 200);
  const body = await result.json();
  return {
    cookie: result.headers.get("set-cookie").split(";")[0],
    csrf: body.csrf,
  };
}
const academy = await signIn("academy@example.com", "academy"),
  study = await signIn("study@example.com", "study"),
  dev = await signIn("dev@example.com", "devineers");
const headers = (s) => ({ cookie: s.cookie, "x-csrf-token": s.csrf });
const state = async (s) =>
  (await fetch(base + "/api/admin/state", { headers: headers(s) })).json();
async function save(url, body, s) {
  const current = await state(s);
  return send(
    url,
    body,
    { ...headers(s), "if-match": String(current.revision) },
    "PUT",
  );
}
test("unregistered email and cross-section login are rejected without OTP disclosure", async () => {
  for (const payload of [
    { email: "unknown@example.com", section: "academy" },
    { email: "academy@example.com", section: "study" },
  ]) {
    const result = await send("/api/admin/request-otp", payload);
    assert.equal(result.status, 401);
    assert.equal((await result.json()).code, undefined);
  }
  assert.equal(
    (
      await send("/api/admin/verify-otp", {
        email: "academy@example.com",
        section: "academy",
        code: "000000",
      })
    ).status,
    401,
  );
});
test("OTP sign-in uses HttpOnly cookies and the code cannot be replayed", async () => {
  const replay = await send("/api/admin/verify-otp", {
    email: "academy@example.com",
    section: "academy",
    code: codes.get("academy@example.comacademy"),
  });
  assert.equal(replay.status, 401);
  const session = await fetch(base + "/api/admin/session?section=academy", {
    headers: headers(academy),
  });
  const value = await session.json();
  assert.equal(value.authenticated, true);
  assert.equal(value.section, "academy");
  assert.equal(
    (
      await (
        await fetch(base + "/api/admin/session?section=study", {
          headers: headers(academy),
        })
      ).json()
    ).authenticated,
    false,
  );
});
test("admin state and mutations are protected by session and CSRF", async () => {
  assert.equal((await fetch(base + "/api/admin/state")).status, 401);
  const denied = await send(
    "/api/admin/page",
    { path: "/computeracademy-about", fields: {} },
    { cookie: academy.cookie, "if-match": "0" },
    "PUT",
  );
  assert.equal(denied.status, 403);
});
test("each dashboard only receives its own content and requests", async () => {
  await send("/api/academy-contact", {
    fullName: "Academy student",
    email: "",
    phone: "",
    subject: "Course",
    message: "Timetable request",
  });
  await send("/api/study-contact", {
    fullName: "Study student",
    email: "student@example.com",
    phone: "9800000000",
    location: "Pokhara",
    age: "22",
    message: "Study request",
  });
  const ca = await state(academy),
    as = await state(study),
    pd = await state(dev);
  assert.ok(ca.pagesCatalogue.every((p) => p.section === "academy"));
  assert.ok(as.pagesCatalogue.every((p) => p.section === "study"));
  assert.ok(
    pd.pagesCatalogue.every((p) => ["devineers", "group"].includes(p.section)),
  );
  assert.equal(ca.requests.length, 1);
  assert.equal(ca.requests[0].payload.fullName, "Academy student");
  assert.equal(as.requests[0].payload.fullName, "Study student");
  assert.equal(pd.requests.length, 0);
  assert.equal(
    (
      await save(
        "/api/admin/page",
        { path: "/abroadstudy-about", fields: {} },
        academy,
      )
    ).status,
    404,
  );
  assert.equal(
    (
      await save(
        "/api/admin/collection/study/news/new",
        { title: "Wrong section", status: "published" },
        academy,
      )
    ).status,
    400,
  );
});
test("saved page text, links and metadata are published without HTML injection", async () => {
  const pages = await (
      await fetch(base + "/api/admin/catalogue", { headers: headers(academy) })
    ).json(),
    page = pages.find((p) => p.path === "/computeracademy-about"),
    field = page.fields.find((f) => f.attribute === "text");
  const result = await save(
    "/api/admin/page",
    {
      path: page.path,
      title: "Updated academy title",
      fields: { [field.id]: "<script>plain text only</script>" },
    },
    academy,
  );
  assert.equal(result.status, 200);
  const content = await (await fetch(base + "/api/content")).json();
  assert.equal(
    content.pages[page.path].fields[field.id],
    "<script>plain text only</script>",
  );
  assert.ok(content.pages[page.path].targets[field.id].selector);
  assert.equal(content.requests, undefined);
  assert.equal(content.certificates, undefined);
  const html = await (await fetch(base + page.path)).text();
  assert.match(html, /<title>Updated academy title<\/title>/);
  assert.ok(html.includes('rel="canonical"'));
});
test("stale saves, unknown fields and script URLs are rejected", async () => {
  const pages = await (
      await fetch(base + "/api/admin/catalogue", { headers: headers(academy) })
    ).json(),
    page = pages.find((p) => p.fields.some((f) => f.attribute === "href")),
    link = page.fields.find((f) => f.attribute === "href");
  assert.equal(
    (
      await save(
        "/api/admin/page",
        { path: page.path, fields: { [link.id]: "javascript:alert(1)" } },
        academy,
      )
    ).status,
    400,
  );
  assert.equal(
    (
      await save(
        "/api/admin/page",
        { path: page.path, fields: { "invented-field": "hello" } },
        academy,
      )
    ).status,
    400,
  );
  const response = await send(
    "/api/admin/page",
    { path: page.path, fields: {} },
    { ...headers(academy), "if-match": "-1" },
    "PUT",
  );
  assert.equal(response.status, 409);
});
test("drafts stay private, published news appears and original content can be restored", async () => {
  let result = await save(
    "/api/admin/collection/academy/news/new",
    { title: "Private draft", description: "Not public", status: "draft" },
    academy,
  );
  assert.equal(result.status, 200);
  const draft = (await result.json()).result;
  let content = await (await fetch(base + "/api/content")).json();
  assert.equal(content.collections["academy:news"].items.length, 0);
  result = await save(
    "/api/admin/collection/academy/news/" + draft.id,
    {
      title: "New workshop",
      description: "Now open for enrolment.",
      status: "published",
    },
    academy,
  );
  assert.equal(result.status, 200);
  content = await (await fetch(base + "/api/content")).json();
  assert.equal(
    content.collections["academy:news"].items[0].title,
    "New workshop",
  );
  const current = await state(academy);
  const restored = await send(
    "/api/admin/collection/academy/news/restore",
    {},
    { ...headers(academy), "if-match": String(current.revision) },
  );
  assert.equal(restored.status, 200);
  content = await (await fetch(base + "/api/content")).json();
  assert.equal(content.collections["academy:news"], undefined);
});
test("certificate creation, duplicate prevention and revocation control public verification", async () => {
  const data = {
    certificateNumber: "PCM-TEST-01",
    studentName: "Test Student",
    course: "Database Management",
    issuedAt: "2026-12-09",
    active: true,
  };
  let response = await save("/api/admin/certificate/new", data, academy);
  assert.equal(response.status, 200);
  const record = (await response.json()).result;
  assert.equal(
    (await save("/api/admin/certificate/new", data, academy)).status,
    409,
  );
  assert.equal(
    (await save("/api/admin/certificate/new", data, study)).status,
    403,
  );
  let verified = await (
    await send("/api/verification", { certificate: "pcm-test-01" })
  ).json();
  assert.equal(verified.verified, true);
  assert.equal(verified.certificate.active, undefined);
  assert.equal(verified.certificate.id, undefined);
  await save(
    "/api/admin/certificate/" + record.id,
    { ...data, active: false },
    academy,
  );
  verified = await (
    await send("/api/verification", { certificate: "PCM-TEST-01" })
  ).json();
  assert.equal(verified.verified, false);
});
test("request notes persist and other sections cannot modify them", async () => {
  const record = (await state(academy)).requests[0];
  assert.equal(
    (
      await send(
        "/api/admin/requests/" + record.id,
        { status: "resolved", notes: "Called student." },
        headers(study),
        "PATCH",
      )
    ).status,
    404,
  );
  assert.equal(
    (
      await send(
        "/api/admin/requests/" + record.id,
        { status: "resolved", notes: "Called student." },
        headers(academy),
        "PATCH",
      )
    ).status,
    200,
  );
  const request = (await state(academy)).requests[0];
  assert.equal(request.status, "resolved");
  assert.equal(request.notes, "Called student.");
});
test("media validates file content and scoped backup omits accounts", async () => {
  const response = await fetch(base + "/api/admin/media", {
    method: "POST",
    headers: {
      ...headers(academy),
      "content-type": "image/png",
      "x-file-name": "bad.png",
    },
    body: Buffer.from("<script>not an image</script>"),
  });
  assert.equal(response.status, 400);
  const pdf = Buffer.from("%PDF-1.4\n% test upload for validation\n%%EOF");
  const saved = await fetch(base + "/api/admin/media", {
    method: "POST",
    headers: {
      ...headers(academy),
      "content-type": "application/pdf",
      "x-file-name": "test.pdf",
    },
    body: pdf,
  });
  assert.equal(saved.status, 201);
  const media = await saved.json();
  const file = await fetch(base + media.url);
  assert.equal(file.status, 200);
  assert.equal(file.headers.get("content-disposition"), "attachment");
  assert.equal((await state(study)).media.length, 0);
  const backup = await (
    await fetch(base + "/api/admin/backup", { headers: headers(academy) })
  ).json();
  assert.equal(backup.content.requests.length, 1);
  assert.equal(
    backup.content.pagesCatalogue.some((p) => p.section === "study"),
    false,
  );
  assert.equal(backup.content.accounts, undefined);
});
test("logout invalidates the session", async () => {
  assert.equal((await send("/api/admin/logout", {}, headers(dev))).status, 200);
  assert.equal(
    (await fetch(base + "/api/admin/state", { headers: headers(dev) })).status,
    401,
  );
});
test("OTP expires, resend cooldown works, and revoked section access ends a session", async () => {
  const file = path.join(dir, "isolated-account.json");
  await createAccount(file, "expire@example.com", ["academy"]);
  let now = 1000,
    otp = "";
  const auth = createAuth(
    file,
    false,
    async (_email, code) => {
      otp = code;
      return "email";
    },
    () => now,
  );
  await auth.request("expire@example.com", "academy");
  await assert.rejects(
    auth.request("expire@example.com", "academy"),
    /wait 60 seconds/,
  );
  now += 301000;
  assert.equal(await auth.verify("expire@example.com", "academy", otp), null);
  await auth.request("expire@example.com", "academy");
  const session = await auth.verify("expire@example.com", "academy", otp);
  assert.ok(session);
  assert.match(auth.cookie(session.token, 100), /HttpOnly; SameSite=Strict/);
  await createAccount(file, "expire@example.com", ["study"]);
  assert.equal(await auth.session("pocomat_admin=" + session.token), null);
});

test("production serves separate website and admin builds with working admin assets", async () => {
  const publicPage = await (await fetch(base + "/computeracademy-home")).text();
  assert.match(publicPage, /src="\/assets\//);
  for (const route of [
    "/admin-ca/login",
    "/admin-as/login",
    "/admin-pd/login",
  ]) {
    const response = await fetch(base + route);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /src="\/admin\/assets\//);
    assert.match(html, /noindex, follow/);
    assert.ok(html.includes(`href="https://pocomat.com${route}"`));
  }
  const logo = await fetch(base + "/admin/assets/academy-logo.jpg");
  assert.equal(logo.status, 200);
  assert.match(logo.headers.get("content-type"), /image\/jpeg/);
});
