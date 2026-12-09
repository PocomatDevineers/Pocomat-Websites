import { test, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminApp from "../src/AdminApp";
import { adminApi, type AdminState } from "../src/api";
vi.mock("../src/api", async (original) => {
  const actual = await original<typeof import("../src/api")>();
  return {
    ...actual,
    adminApi: {
      get: vi.fn(),
      post: vi.fn(),
      request: vi.fn(),
      defaults: { headers: { common: {} } },
    },
  };
});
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
  pages: {},
  collections: { "academy:news": { managed: false, items: [] } },
  certificates: [],
  media: [],
  audit: [],
  requests: [],
  pagesCatalogue: [page],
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
function signedIn() {
  mockGet.mockImplementation(async (url) => ({
    data:
      url === "/state"
        ? structuredClone(state)
        : url === "/catalogue"
          ? [page]
          : {
              authenticated: true,
              configured: true,
              email: "admin@example.com",
              section: "academy",
              csrf: "test-csrf",
            },
  }));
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
