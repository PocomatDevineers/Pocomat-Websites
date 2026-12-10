import { test, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminApp from "../src/AdminApp";
import { adminApi, dataApi, type AdminState } from "../src/api";
import { toForm, toPayload } from "../src/ResourceEditor";
import { KINDS } from "../src/resources";
vi.mock("../src/api", async (original) => {
  const actual = await original<typeof import("../src/api")>();
  return {
    ...actual,
    adminApi: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn(),
      request: vi.fn(),
      defaults: { headers: { common: {} } },
    },
    dataApi: {
      get: vi.fn(),
      post: vi.fn(),
      put: vi.fn(),
      delete: vi.fn(),
      request: vi.fn(),
      defaults: { headers: { common: {} } },
    },
  };
});
const dataGet = vi.mocked(dataApi.get),
  dataPost = vi.mocked(dataApi.post),
  dataRequest = vi.mocked(dataApi.request);
const mockGet = vi.mocked(adminApi.get),
  mockPost = vi.mocked(adminApi.post),
  mockRequest = vi.mocked(adminApi.request);
const page = {
  path: "/computeracademy-about",
  title: "About academy",
  section: "academy",
  fields: [
    {
      id: "h1:0:text",
      selector: "h1:nth-child(1)",
      tag: "h1",
      index: 0,
      attribute: "text",
      value: "Original heading",
      label: "H1 · Original heading",
    },
  ],
};
const state: AdminState = {
  revision: 0,
  role: "admin",
  pages: {},
  media: [],
  audit: [],
  requests: [
    {
      id: "e1",
      resource: "ca-enrollments",
      kind: "Enrollment",
      createdAt: "2026-12-01T10:00:00.000Z",
      status: "pending",
      payload: { fullName: "Gita Sharma", email: "gita@example.com", course: "Accounting Courses" },
    },
    {
      id: "c1",
      resource: "ca-contacts",
      kind: "Contact message",
      createdAt: "2026-11-30T10:00:00.000Z",
      status: "new",
      payload: { name: "Hari", email: "hari@example.com", message: "Hello" },
    },
  ],
  pagesCatalogue: [page],
  published: 3,
};
beforeEach(() => {
  cleanup();
  vi.clearAllMocks();
  localStorage.clear();
  mockGet.mockImplementation(async (url) => ({
    data:
      url === "/state"
        ? structuredClone(state)
        : url === "/catalogue"
          ? [page]
          : { authenticated: false, configured: true },
  }));
});
function open(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AdminApp />
    </MemoryRouter>,
  );
}
for (const [path, title] of [
  ["/admin-ca/login", "Computer Academy Admin"],
  ["/admin-as/login", "Abroad Study Admin"],
  ["/admin-pd/login", "POCOMAT Devineers Admin"],
])
  test("matching OTP login at " + path, async () => {
    open(path);
    expect(await screen.findByRole("heading", { name: title })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Send OTP" })).toBeTruthy();
    expect(screen.queryByLabelText(/password/i)).toBeNull();
    expect(
      (screen.getByPlaceholderText("admin@email.com") as HTMLInputElement).type,
    ).toBe("email");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    await userEvent.click(screen.getByTitle("Light mode"));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
test("unknown email displays the original login error", async () => {
  mockPost.mockRejectedValueOnce(new Error("No admin found with this email"));
  open("/admin-ca/login");
  await userEvent.type(
    await screen.findByPlaceholderText("admin@email.com"),
    "unknown@example.com",
  );
  await userEvent.click(screen.getByRole("button", { name: "Send OTP" }));
  expect((await screen.findByRole("alert")).textContent).toContain(
    "No admin found with this email",
  );
});
test("email OTP request and verification open the correct dashboard", async () => {
  mockPost.mockImplementation(async (url) => ({
    data:
      url === "/request-otp"
        ? { sent: true, delivery: "email" }
        : {
            authenticated: true,
            email: "admin@example.com",
            section: "academy",
            csrf: "test-csrf",
          },
  }));
  open("/admin-ca/login");
  await userEvent.type(
    await screen.findByPlaceholderText("admin@email.com"),
    "admin@example.com",
  );
  await userEvent.click(screen.getByRole("button", { name: "Send OTP" }));
  await userEvent.type(
    await screen.findByPlaceholderText("6-digit code"),
    "123456",
  );
  await userEvent.click(screen.getByRole("button", { name: "Verify OTP" }));
  expect(await screen.findByRole("heading", { name: "Overview" })).toBeTruthy();
  expect(mockPost).toHaveBeenCalledWith("/request-otp", {
    email: "admin@example.com",
    section: "academy",
  });
  expect(mockPost).toHaveBeenCalledWith("/verify-otp", {
    email: "admin@example.com",
    section: "academy",
    code: "123456",
  });
  expect(localStorage.getItem("csrf")).toBeNull();
});
function signedIn(role: "admin" | "super-admin" = "admin", section = "academy") {
  mockGet.mockImplementation(async (url) => ({
    data:
      url === "/state"
        ? { ...structuredClone(state), role }
        : url === "/admins"
          ? [{ id: "a1", name: "Owner", email: "admin@example.com", role: "super-admin", sections: ["ca", "abroad", "wd"] }]
        : url === "/catalogue"
          ? [page]
          : {
              authenticated: true,
              configured: true,
              email: "admin@example.com",
              section,
              csrf: "test-csrf",
            },
  }));
  dataGet.mockResolvedValue({ data: [] });
}
test("page edits include a revision and preserve input on failure", async () => {
  signedIn();
  mockRequest.mockRejectedValueOnce(
    new Error("Content changed in another session."),
  );
  open("/admin-ca/pages");
  const field = await screen.findByLabelText("H1 · Original heading");
  await userEvent.clear(field);
  await userEvent.type(field, "Updated heading");
  await userEvent.click(screen.getByRole("button", { name: "Save page" }));
  await screen.findByRole("alert");
  expect((field as HTMLInputElement).value).toBe("Updated heading");
  expect(mockRequest).toHaveBeenCalledWith(
    expect.objectContaining({
      method: "PUT",
      url: "/page",
      headers: { "If-Match": "0" },
      data: expect.objectContaining({
        path: "/computeracademy-about",
        fields: { "h1:0:text": "Updated heading" },
      }),
    }),
  );
});
test("academy menu exposes certificates and hides Devineers-only content", async () => {
  signedIn();
  open("/admin-ca/dashboard");
  await screen.findByRole("heading", { name: "Overview" });
  expect(screen.getByRole("link", { name: "Certificates" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Portfolio" })).toBeNull();
});
test("Devineers menu shows its own lists; Admins tab only for the super admin", async () => {
  signedIn("admin", "devineers");
  open("/admin-pd/dashboard");
  await screen.findByRole("heading", { name: "Overview" });
  for (const name of ["Courses", "Services", "Team", "Portfolio", "News & notices", "Testimonials", "Downloads", "Students"])
    expect(screen.getByRole("link", { name })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Certificates" })).toBeNull();
  expect(screen.queryByRole("link", { name: "Admins" })).toBeNull();
  cleanup();
  signedIn("super-admin", "devineers");
  open("/admin-pd/admins");
  expect(await screen.findByText("Owner")).toBeTruthy();
});
test("overview counts pending and new requests", async () => {
  signedIn();
  open("/admin-ca/dashboard");
  await screen.findByRole("heading", { name: "Overview" });
  expect(await screen.findByText("Gita Sharma")).toBeTruthy();
  expect(screen.getByText("New requests").previousElementSibling?.textContent).toBe("2");
});
test("inbox: accepting an enrollment calls the enrollment endpoint", async () => {
  signedIn();
  dataRequest.mockResolvedValue({ data: {} });
  open("/admin-ca/requests");
  await screen.findByText("Gita Sharma");
  await userEvent.click(screen.getAllByRole("button", { name: "View →" })[0]);
  await userEvent.click(screen.getByRole("button", { name: /Accept/ }));
  expect(dataRequest).toHaveBeenCalledWith({ method: "PUT", url: "/ca-enrollments/e1/accept", data: undefined });
  await userEvent.click(screen.getAllByRole("button", { name: "View →" })[1]);
  await userEvent.click(screen.getByRole("button", { name: /Mark as read/ }));
  expect(dataRequest).toHaveBeenCalledWith({ method: "PATCH", url: "/ca-contacts/c1/read", data: { read: true } });
});
test("course editor loads drafts too and posts the converted values", async () => {
  signedIn();
  dataGet.mockResolvedValue({ data: [{ _id: "x1", title: "Diploma", slug: "diploma", category: "IT", status: "draft" }] });
  dataPost.mockResolvedValue({ data: { _id: "x2", title: "Accounting", slug: "accounting", category: "Office" } });
  open("/admin-ca/courses");
  expect(await screen.findByText("Diploma")).toBeTruthy();
  expect(dataGet).toHaveBeenCalledWith("/ca-courses", { params: { all: "true" } });
  await userEvent.type(screen.getByLabelText("Title *"), "Accounting");
  await userEvent.type(screen.getByLabelText("Slug (web address) *"), "accounting");
  await userEvent.type(screen.getByLabelText("Category *"), "Office");
  await userEvent.type(screen.getByLabelText("Highlights (one per line)"), "Tally{enter}VAT");
  await userEvent.type(screen.getByLabelText("Syllabus (one per line: step | topic)"), "1 | Basics");
  await userEvent.click(screen.getByRole("button", { name: "Save course" }));
  await waitFor(() => expect(dataPost).toHaveBeenCalled());
  const [url, body] = dataPost.mock.calls[0] as [string, Record<string, unknown>];
  expect(url).toBe("/ca-courses");
  expect(body).toMatchObject({
    title: "Accounting",
    slug: "accounting",
    highlights: ["Tally", "VAT"],
    curriculum: [{ step: "1", title: "Basics" }],
    status: "published",
  });
  expect(body).not.toHaveProperty("rating");
  expect(await screen.findByText("Course saved.")).toBeTruthy();
});
test("form conversion keeps every field type round-trip safe", () => {
  const course = KINDS.find((k) => k.tab === "courses")!.fields;
  const doc = { title: "T", slug: "t", category: "C", highlights: ["a", "b"], curriculum: [{ step: "1", title: "x | y" }, { title: "z" }], rating: 4.5, status: "draft" };
  const back = toPayload(course, toForm(course, doc));
  expect(back).toMatchObject({ title: "T", highlights: ["a", "b"], curriculum: [{ step: "1", title: "x | y" }, { step: "", title: "z" }], rating: 4.5, status: "draft" });
  const news = KINDS.find((k) => k.tab === "news")!.fields;
  expect(toForm(news, { date: "2026-07-23T00:00:00.000Z" }).date).toBe("2026-07-23");
  expect(toPayload(news, toForm(news, {}))).not.toHaveProperty("date");
  const portfolio = KINDS.find((k) => k.tab === "portfolio")!.fields;
  expect(toPayload(portfolio, toForm(portfolio, { featured: true })).featured).toBe(true);
});
test("team: copy the website team, then replace and remove a photo", async () => {
  signedIn("admin", "devineers");
  const team = [
    { _id: "m1", name: "Ashim Shrestha", role: "Branch Chief", specialization: "Leadership", image: "/assets/reference/7e491f3f3c085a.jpg", order: 1, status: "published" },
    { _id: "m2", name: "Manu", role: "Designer", image: "", order: 2, status: "published" },
  ];
  dataPost.mockResolvedValue({ data: team });
  const dataPut = vi.mocked(dataApi.put);
  dataPut.mockImplementation(async (_url, body) => ({ data: { ...team[0], ...(body as object) } }));
  vi.mocked(adminApi.post).mockResolvedValue({ data: { url: "https://res.cloudinary.com/demo/image/upload/v1/new.png" } });
  open("/admin-pd/team");

  // Empty list: the copy button is offered.
  const copy = await screen.findByRole("button", { name: "Copy current website team" });
  dataGet.mockResolvedValue({ data: team }); // the list after copying
  await userEvent.click(copy);
  expect(dataPost).toHaveBeenCalledWith("/wd-team/import-original");
  expect(await screen.findByText(/Copied 2 items/)).toBeTruthy();

  // Open a member: round photo preview, Replace photo upload.
  await userEvent.click(await screen.findByRole("button", { name: /Ashim Shrestha/ }));
  const preview = screen.getByAltText("Selected preview") as HTMLImageElement;
  expect(preview.closest(".pc-media-round")).not.toBeNull();
  expect(screen.getByText("Replace photo")).toBeTruthy();
  const file = new File([new Uint8Array([137, 80, 78, 71])], "new.png", { type: "image/png" });
  await userEvent.upload(screen.getByLabelText("Upload Photo"), file);
  await waitFor(() =>
    expect((screen.getByAltText("Selected preview") as HTMLImageElement).src).toBe(
      "https://res.cloudinary.com/demo/image/upload/v1/new.png",
    ),
  );
  await userEvent.click(screen.getByRole("button", { name: "Save team member" }));
  await waitFor(() =>
    expect(dataPut).toHaveBeenCalledWith(
      "/wd-team/m1",
      expect.objectContaining({ image: "https://res.cloudinary.com/demo/image/upload/v1/new.png" }),
    ),
  );

  // Remove photo: saved as empty, so the website shows initials.
  await userEvent.click(screen.getByRole("button", { name: "Remove photo" }));
  expect(screen.queryByAltText("Selected preview")).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Save team member" }));
  await waitFor(() => expect(dataPut).toHaveBeenLastCalledWith("/wd-team/m1", expect.objectContaining({ image: "" })));
});
test("page editor images have Replace but no Remove (the design needs them)", async () => {
  signedIn();
  const imagePage = { ...page, fields: [{ ...page.fields[0], id: "img:0:src", attribute: "src", value: "/logo.png", label: "Logo" }] };
  mockGet.mockImplementation(async (url) => ({
    data:
      url === "/state"
        ? { ...structuredClone(state), pagesCatalogue: [imagePage] }
        : url === "/catalogue"
          ? [imagePage]
          : { authenticated: true, configured: true, email: "admin@example.com", section: "academy", csrf: "t" },
  }));
  open("/admin-ca/pages");
  expect(await screen.findByText("Replace image")).toBeTruthy();
  expect(screen.queryByRole("button", { name: /Remove/ })).toBeNull();
});
