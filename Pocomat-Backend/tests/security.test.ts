// Security rules: trusted origins, the CSRF token check and double-accepting an enrollment.
import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config.js";
import { client, signIn, startHarness, type Harness } from "./helpers.js";

test("local development addresses are trusted only outside production", () => {
  const dev = loadConfig({ NODE_ENV: "development" });
  const prod = loadConfig({ NODE_ENV: "production", APP_ORIGINS: "https://admin.example.com" });
  assert.ok(dev.origins.includes("http://localhost:5173"));
  assert.ok(!prod.origins.some((o) => o.includes("localhost") || o.includes("127.0.0.1")));
  assert.ok(prod.origins.includes("https://pocomat.com"));
  assert.ok(prod.origins.includes("https://admin.example.com"));
});

let h: Harness;
before(async () => {
  h = await startHarness();
});
beforeEach(() => h.reset());
after(() => h.stop());

test("a wrong, short or missing CSRF token is refused", async () => {
  const admin = await signIn(h, "ca@pocomat.test", "academy");
  const body = { title: "Notice", description: "x" };
  for (const token of ["wrong", admin.csrf.slice(0, -1), admin.csrf + "0", ""]) {
    const res = await admin.call("POST", "/api/ca-news", body, { "x-csrf-token": token });
    assert.equal(res.status, 403, "token: " + JSON.stringify(token));
  }
  assert.equal((await admin.call("POST", "/api/ca-news", body)).status, 201, "the right token works");
});

test("accepting the same enrollment twice at once creates only one student", async () => {
  const admin = await signIn(h, "ca@pocomat.test", "academy");
  const enrollment = await client(h)("POST", "/api/ca-enrollments", {
    fullName: "Race Student",
    email: "race@example.com",
    phone: "9800000000",
    address: "Pokhara",
    qualification: "SEE / SLC",
    course: "Accounting Courses",
    preferredTime: "Day",
  });
  assert.equal(enrollment.status, 201, JSON.stringify(enrollment.data));
  const url = `/api/ca-enrollments/${enrollment.data.reference}/accept`;
  const results = await Promise.all(Array.from({ length: 5 }, () => admin.call("PUT", url)));
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409, 409, 409, 409]);
  const students = (await admin.call("GET", "/api/ca-students")).data;
  assert.equal(students.filter((s: any) => s.name === "Race Student").length, 1);
  assert.equal((await admin.call("PUT", "/api/ca-enrollments/000000000000000000000000/accept")).status, 404);
});
