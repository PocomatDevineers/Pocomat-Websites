import test, { after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp } from "../server/dist/app.js";
const dir = await mkdtemp(path.join(tmpdir(), "devineers-test-"));
const dataFile = path.join(dir, "requests.json");
const server = createApp({
  dataFile,
  adminToken: "test-only-export-token",
  rateLimitMax: 100,
  origins: ["http://localhost:5173"],
}).listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await rm(dir, { recursive: true, force: true });
});
const identity = {
  fullName: "Test Student",
  email: "student@example.com",
  phone: "9800000000",
};
const post = (kind, data) =>
  fetch(`${base}/api/${kind}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });

test("all three forms persist validated records and return references", async () => {
  const samples = [
    [
      "contact",
      {
        ...identity,
        subject: "Course inquiry",
        message: "Please share the next course schedule.",
      },
    ],
    [
      "enrollment",
      {
        ...identity,
        address: "Pokhara",
        qualification: "Bachelor's",
        course: "Web Development",
        preferredTime: "Morning",
        guardian: "",
        notes: "",
      },
    ],
    [
      "quote",
      {
        ...identity,
        service: "Web Development",
        budget: "Not sure yet",
        timeline: "Flexible / Not sure",
        details: "Build a website for our business.",
      },
    ],
  ];
  for (const [kind, payload] of samples) {
    const res = await post(kind, payload);
    assert.equal(res.status, 201);
    const result = await res.json();
    assert.ok(result.reference);
  }
  const records = JSON.parse(await readFile(dataFile, "utf8"));
  assert.equal(records.length, 3);
  assert.deepEqual(
    records.map((r) => r.kind),
    ["contact", "enrollment", "quote"],
  );
});
test("invalid email, missing fields, and unsupported course are rejected", async () => {
  const res = await post("contact", {
    ...identity,
    email: "invalid",
    subject: "A",
    message: "",
  });
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.ok(body.errors.email);
  assert.ok(body.errors.message);
  const enroll = await post("enrollment", {
    ...identity,
    address: "Pokhara",
    qualification: "Bachelor's",
    course: "Unpublished course",
    preferredTime: "Morning",
  });
  assert.equal(enroll.status, 400);
  const phone = await post("contact", {
    ...identity,
    phone: "-------",
    subject: "Inquiry",
    message: "Please share details.",
  });
  assert.equal(phone.status, 400);
});
test("parallel submissions do not overwrite each other", async () => {
  const before = JSON.parse(await readFile(dataFile, "utf8")).length;
  const results = await Promise.all(
    Array.from({ length: 8 }, (_, i) =>
      post("contact", {
        ...identity,
        subject: `Parallel ${i}`,
        message: "A concurrent test submission.",
      }),
    ),
  );
  assert.ok(results.every((r) => r.status === 201));
  const records = JSON.parse(await readFile(dataFile, "utf8"));
  assert.equal(records.length, before + 8);
  assert.equal(new Set(records.map((r) => r.id)).size, records.length);
});
test("request export requires a server-side token", async () => {
  assert.equal((await fetch(`${base}/api/admin/requests`)).status, 401);
  const res = await fetch(`${base}/api/admin/requests`, {
    headers: { authorization: "Bearer test-only-export-token" },
  });
  assert.equal(res.status, 200);
  assert.ok((await res.json()).requests.length >= 3);
  assert.equal(res.headers.get("cache-control"), "no-store");
});
test("unexpected origins and unknown API routes are rejected", async () => {
  const res = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: {
      origin: "https://untrusted.example",
      "content-type": "application/json",
    },
    body: JSON.stringify(identity),
  });
  assert.equal(res.status, 403);
  assert.equal((await fetch(`${base}/api/unknown`)).status, 404);
});
test("malformed JSON returns a useful client error", async () => {
  const res = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).message, "Invalid JSON body.");
});

test("contact keeps the reference email and phone fields optional", async () => {
  const response = await post("contact", {
    fullName: "Test Visitor",
    email: "",
    phone: "",
    subject: "General inquiry",
    message: "A synthetic message without optional contact fields.",
  });
  assert.equal(response.status, 201);
});

test("academy enrollment, study requests and consultation persist independently", async () => {
  for (const [kind, payload] of [
    [
      "academy-contact",
      {
        ...identity,
        subject: "",
        message: "Please share the academy timetable.",
      },
    ],
    [
      "academy-enrollment",
      {
        ...identity,
        address: "Pokhara",
        qualification: "Bachelor's",
        course: "Database Management",
        preferredTime: "Evening",
      },
    ],
    [
      "study-contact",
      {
        ...identity,
        location: "Pokhara",
        age: "22",
        message: "Please explain the university application process.",
      },
    ],
    [
      "consultation",
      { ...identity, location: "Pokhara", preferredTime: "Morning Batch" },
    ],
    [
      "study-eligibility",
      {
        ...identity,
        qualification: "Bachelors",
        gpa: "3.2",
        completionYear: "2025",
        destination: "UK",
        intake: "Feb",
        takenTest: "No",
        consent: "on",
      },
    ],
  ]) {
    const res = await post(kind, payload);
    assert.equal(res.status, 201, JSON.stringify(await res.clone().json()));
    assert.ok((await res.json()).reference);
  }
  const records = JSON.parse(await readFile(dataFile, "utf8"));
  assert.ok(
    records.some(
      (r) => r.kind === "study-eligibility" && r.payload.destination === "UK",
    ),
  );
});
test("eligibility consent and English-test selection are validated", async () => {
  const payload = {
    ...identity,
    qualification: "Bachelors",
    gpa: "3.2",
    completionYear: "2025",
    destination: "UK",
    takenTest: "Yes",
  };
  assert.equal((await post("study-eligibility", payload)).status, 400);
  assert.equal(
    (await post("study-eligibility", { ...payload, consent: "on" })).status,
    400,
  );
  assert.equal(
    (
      await post("study-eligibility", {
        ...payload,
        consent: "on",
        testType: "IELTS",
        score: "7",
      })
    ).status,
    201,
  );
});
test("certificate verification reports unavailable until records are imported", async () => {
  const res = await post("verification", { certificate: "PCM-2026-1234" });
  assert.equal(res.status, 503);
  const body = await res.json();
  assert.match(body.message, /not been imported/);
  assert.equal(body.verified, undefined);
});
test("direct page requests serve a unique canonical before JavaScript runs", async () => {
  for (const [route, expected] of [
    ["/", "/"],
    [
      "/computeracademy-course/accounting-courses?campaign=test",
      "/computeracademy-course/accounting-courses",
    ],
    ["/abroadstudy-destination/UK", "/abroadstudy-destination/uk"],
    [
      "/pocomatdevineers-services?service=logo-design",
      "/pocomatdevineers-services",
    ],
  ]) {
    const res = await fetch(base + route);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
    assert.ok(html.includes(`href="https://pocomat.com${expected}"`));
  }
  const notFound = await fetch(base + "/unknown-page");
  assert.equal(notFound.status, 404);
  assert.match(await notFound.text(), /noindex, follow/);
});
