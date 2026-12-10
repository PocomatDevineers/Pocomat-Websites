// Each website form posts to the right backend endpoint with the field names
// the backend expects.
import { afterEach, expect, test, vi } from "vitest";
import { api, submitRequest } from "../src/lib/apiClient/api";

afterEach(() => vi.restoreAllMocks());
const person = { fullName: "Test Student", email: "s@example.com", phone: "9800000000" };

test.each([
  ["contact", { ...person, subject: "Hi", message: "Hello" }, "/wd-contacts", { name: "Test Student", email: "s@example.com", phone: "9800000000", subject: "Hi", message: "Hello" }],
  ["academy-contact", { ...person, message: "Hello" }, "/ca-contacts", { name: "Test Student", email: "s@example.com", phone: "9800000000", message: "Hello" }],
  ["enrollment", { ...person, address: "Pokhara", qualification: "Bachelor's", course: "Web Development", preferredTime: "Morning", guardian: "Hari", notes: "" }, "/wd-enrollments", { ...person, address: "Pokhara", qualification: "Bachelor's", course: "Web Development", preferredTime: "Morning", guardianName: "Hari", notes: "" }],
  ["academy-enrollment", { ...person, address: "Pokhara", qualification: "SEE / SLC", course: "Accounting Courses", preferredTime: "Day" }, "/ca-enrollments", { ...person, address: "Pokhara", qualification: "SEE / SLC", course: "Accounting Courses", preferredTime: "Day" }],
  ["quote", { ...person, service: "UI/UX Design", budget: "Not sure yet", timeline: "1-2 weeks", details: "Shop" }, "/wd-quotes", { ...person, service: "UI/UX Design", budget: "Not sure yet", timeline: "1-2 weeks", details: "Shop" }],
  ["study-contact", { ...person, location: "Pokhara", age: "21", message: "UK" }, "/abroad-contacts", { name: "Test Student", email: "s@example.com", phone: "9800000000", location: "Pokhara", age: "21", message: "UK" }],
  ["consultation", { ...person, location: "", preferredTime: "Morning Batch", course: "Book Consultation", bookingType: "consultation" }, "/abroad-seat-bookings", { ...person, location: "", preferredBatch: "Morning Batch", course: "Book Consultation", type: "consultation" }],
  ["study-eligibility", { ...person, qualification: "Bachelors", gpa: "3.2", completionYear: "2024", destination: "UK", intake: "Feb", takenTest: "No", consent: "on" }, "/abroad-applications", { ...person, qualification: "Bachelors", gpa: "3.2", completionYear: "2024", destination: "UK", intake: "Feb", englishTest: "No", agreeToContact: true }],
] as const)("%s form posts to %s", async (kind, data, endpoint, body) => {
  const post = vi.spyOn(api, "post").mockResolvedValue({ data: { success: true, reference: "abc" } });
  const result = await submitRequest(kind, { ...data } as Record<string, string>);
  expect(post).toHaveBeenCalledWith(endpoint, body);
  expect(result.reference).toBe("abc");
});

test("unexpected form fields are never sent (the backend would refuse them)", async () => {
  const post = vi.spyOn(api, "post").mockResolvedValue({ data: { success: true } });
  await submitRequest("contact", { ...person, subject: "Hi", message: "Hello", status: "accepted" });
  expect(post.mock.calls[0][1]).not.toHaveProperty("status");
});

test("certificate verification: found, revoked and not found", async () => {
  const get = vi.spyOn(api, "get");
  get.mockResolvedValueOnce({ data: { verified: true, message: "Certificate verified: Sita - Diploma" } });
  const ok = await submitRequest("verification", { certificate: " PCA-1 " });
  expect(get.mock.calls[0][0]).toBe("/ca-certificates/verify/PCA-1");
  expect(ok).toMatchObject({ success: true, verified: true });
  get.mockResolvedValueOnce({ data: { verified: false, message: "No matching certificate was found." } });
  const missing = await submitRequest("verification", { certificate: "X-1" });
  expect(missing).toMatchObject({ verified: false, message: "No matching certificate was found." });
  get.mockResolvedValueOnce({ data: { verified: false, message: "This certificate has been revoked." } });
  expect((await submitRequest("verification", { certificate: "X-2" })).verified).toBe(false);
});
