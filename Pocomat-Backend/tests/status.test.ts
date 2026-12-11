// "Check my application": a visitor looks up a form they sent with the
// reference and their email address.
import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { client, signIn, startHarness, type Harness } from "./helpers.js";
import { visitorStatus } from "../src/routes/status.js";

let h: Harness;
let call: ReturnType<typeof client>;
before(async () => {
  h = await startHarness();
  call = client(h);
});
beforeEach(() => h.reset());
after(() => h.stop());

const enrollment = {
  fullName: "Test Student",
  email: "Student@Example.com",
  phone: "9800000000",
  address: "Pokhara",
  qualification: "Bachelor's",
  preferredTime: "Morning",
  course: "Accounting Courses",
};
const check = (reference: string, email: string) => call("POST", "/api/status", { reference, email });

test("an enrollment shows pending, then accepted after the admin accepts it", async () => {
  const sent = await call("POST", "/api/ca-enrollments", enrollment);
  const ref = sent.data.reference;
  // The email is matched without caring about capital letters or spaces.
  const first = await check(ref, "  student@example.COM ");
  assert.equal(first.status, 200);
  assert.equal(first.data.status, "pending");
  assert.equal(first.data.kind, "Enrollment");
  assert.equal(first.data.sectionName, "Computer Academy");
  assert.equal(first.data.course, "Accounting Courses");
  assert.equal(first.headers.get("cache-control"), "no-store");
  // Nothing private is sent back (no phone, address or name).
  assert.equal(first.data.phone, undefined);
  assert.equal(first.data.address, undefined);
  assert.equal(first.data.fullName, undefined);

  const admin = await signIn(h, "academy@pocomat.test", "academy");
  assert.equal((await admin.call("PUT", `/api/ca-enrollments/${ref}/accept`)).status, 200);
  assert.equal((await check(ref, "student@example.com")).data.status, "accepted");
});

test("other forms show received, then seen once an admin marks them read", async () => {
  const sent = await call("POST", "/api/wd-quotes", {
    fullName: "Test Client",
    email: "client@example.com",
    phone: "9800000000",
    service: "UI/UX Design",
    budget: "Not sure yet",
    timeline: "1-2 weeks",
    details: "A shop website",
  });
  const ref = sent.data.reference;
  assert.equal((await check(ref, "client@example.com")).data.status, "received");
  const admin = await signIn(h, "wd@pocomat.test", "devineers");
  await admin.call("PATCH", `/api/wd-quotes/${ref}/read`, { read: true });
  const after = await check(ref, "client@example.com");
  assert.equal(after.data.status, "seen");
  assert.equal(after.data.course, "UI/UX Design");
});

test("a wrong email and an unknown reference get the same answer", async () => {
  const sent = await call("POST", "/api/ca-enrollments", enrollment);
  const wrongEmail = await check(sent.data.reference, "someone@else.com");
  const unknown = await check("0123456789abcdef01234567", "student@example.com");
  assert.equal(wrongEmail.status, 404);
  assert.equal(unknown.status, 404);
  assert.equal(wrongEmail.data.message, unknown.data.message);
  assert.equal(wrongEmail.data.status, undefined);
});

test("a contact message sent without an email cannot be looked up", async () => {
  const sent = await call("POST", "/api/ca-contacts", { name: "No Email", email: "", phone: "9800000000", message: "Hello" });
  assert.equal((await check(sent.data.reference, "")).status, 400);
  assert.equal((await check(sent.data.reference, "a@b.co")).status, 404);
});

test("bad input is refused: short references, MongoDB operators, extra fields", async () => {
  assert.equal((await check("abc", "a@b.co")).status, 400);
  assert.equal((await call("POST", "/api/status", { reference: { $ne: null }, email: "a@b.co" })).status, 400);
  assert.equal(
    (await call("POST", "/api/status", { reference: "0123456789abcdef01234567", email: "a@b.co", extra: 1 })).status,
    400,
  );
});

test("visitorStatus turns saved values into what the visitor sees", () => {
  assert.equal(visitorStatus({ status: "pending" }, true), "pending");
  assert.equal(visitorStatus({}, true), "pending");
  assert.equal(visitorStatus({ status: "accepted" }, true), "accepted");
  assert.equal(visitorStatus({ status: "rejected" }, true), "rejected");
  assert.equal(visitorStatus({ read: false }, false), "received");
  assert.equal(visitorStatus({ read: true }, false), "seen");
});
