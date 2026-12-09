import { test, expect, vi } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { readFileSync } from "node:fs";
import path from "node:path";
import App from "../src/App";
import { submitRequest } from "../src/lib/apiClient/api";
vi.mock("../src/lib/apiClient/api", () => ({ submitRequest: vi.fn() }));
const root = path.resolve(process.cwd(), "..");
const routes = JSON.parse(
  readFileSync(path.join(root, "reference-captures/full-routes.json"), "utf8"),
) as { path: string; file: string; section: string }[];
const assets = JSON.parse(
  readFileSync(path.join(root, "reference-captures/assets.json"), "utf8"),
) as { url: string; local: string }[];
const originals = new Map(assets.map((a) => [a.local, a.url]));
const canonical = (u: string) =>
  originals.get(u) || new URL(u, "https://pocomat.com").href;
function normalizeStyle(value: string) {
  const node = document.createElement("div");
  for (const rule of value.split(";")) {
    const at = rule.indexOf(":");
    if (at > 0)
      node.style.setProperty(
        rule.slice(0, at).trim(),
        rule.slice(at + 1).trim(),
      );
  }
  return node.style.cssText.replace(
    /url\(["']?([^"')]+)["']?\)/g,
    (_, u) => `url(${canonical(u)})`,
  );
}
function shape(main: Element) {
  return [...main.querySelectorAll("*")].map((e) => ({
    tag: e.tagName,
    class: e.getAttribute("class") || "",
    style: normalizeStyle(e.getAttribute("style") || ""),
  }));
}
function open(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}
for (const route of routes)
  test(`public page ${route.path} preserves captured markup`, async () => {
    const expected = document.createElement("div");
    expected.innerHTML = JSON.parse(
      readFileSync(
        path.join(root, "reference-captures/full", route.file + ".json"),
        "utf8",
      ),
    ).html;
    const source = expected.querySelector("main")!;
    open(route.path);
    await waitFor(() =>
      expect(screen.getByRole("main").textContent?.replace(/\s+/g, " ")).toBe(
        source.textContent?.replace(/\s+/g, " "),
      ),
    );
    expect(shape(screen.getByRole("main"))).toEqual(shape(source));
    expect(document.querySelectorAll("link[rel=canonical]")).toHaveLength(1);
    expect(
      document.querySelector("link[rel=canonical]")?.getAttribute("href"),
    ).toBe("https://pocomat.com" + route.path);
    for (const link of screen.getByRole("main").querySelectorAll("a[href]"))
      expect(link.getAttribute("href")).not.toMatch(/^https:\/\/pocomat.com\//);
  });
test("group cards lead to all three local home pages", async () => {
  open("/");
  const links = await screen.findAllByRole("link");
  expect(links.map((x) => x.getAttribute("href"))).toEqual([
    "/computeracademy-home",
    "/abroadstudy-home",
    "/pocomatdevineers-home",
  ]);
});
test("each study dropdown opens independently and mobile menu closes after navigation", async () => {
  const user = userEvent.setup();
  open("/abroadstudy-home");
  await screen.findByRole("heading", { name: /Study Abroad/ });
  const destination = screen.getByRole("button", {
    name: "Destinations",
    exact: true,
  });
  await user.click(destination);
  expect(destination.nextElementSibling?.className).toContain("opacity-100");
  await user.click(
    screen.getByRole("button", { name: "Languages", exact: true }),
  );
  expect(destination.nextElementSibling?.className).toContain("opacity-0");
  const toggle = screen.getByRole("button", { name: "Toggle menu" });
  await user.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  await user.click(
    screen.getAllByRole("link", { name: "Japanese Language" })[0],
  );
  await screen.findByRole("heading", { name: /Japanese Language/, level: 1 });
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});
test("academy syllabus button opens the matching course", async () => {
  const user = userEvent.setup();
  open("/computeracademy-courses");
  await user.click(
    await screen.findByRole("button", {
      name: "View syllabus for Accounting Courses",
    }),
  );
  expect(
    await screen.findByRole("heading", {
      name: "Accounting Courses",
      level: 1,
    }),
  ).toBeTruthy();
});
test("destination FAQs reveal captured answers and close the previous answer", async () => {
  const user = userEvent.setup();
  open("/abroadstudy-destination/usa");
  const first = await screen.findByRole("button", {
    name: "What is the difference between an F-1 Visa and a J-1 Visa?",
  });
  await user.click(first);
  expect(screen.getByText(/The F-1 Visa is the standard/)).toBeTruthy();
  await user.click(
    screen.getByRole("button", {
      name: "How does the STEM OPT extension work for graduates?",
    }),
  );
  expect(screen.queryByText(/The F-1 Visa is the standard/)).toBeNull();
});
test("consultation modal opens, sends only to the local API, and closes with Escape", async () => {
  vi.mocked(submitRequest).mockResolvedValueOnce({
    success: true,
    reference: "local-consultation",
  });
  const user = userEvent.setup();
  open("/abroadstudy-home");
  await user.click(
    await screen.findByRole("button", {
      name: "Book Consultation",
      exact: true,
    }),
  );
  await user.type(
    screen.getByPlaceholderText("Enter Your Name"),
    "Test Student",
  );
  await user.type(screen.getByPlaceholderText("98XXXXXXXX"), "9800000000");
  await user.type(
    screen.getByPlaceholderText("your@email.com"),
    "test@example.com",
  );
  await user.click(screen.getByRole("button", { name: "Confirm Booking" }));
  await screen.findByRole("status");
  expect(submitRequest).toHaveBeenLastCalledWith(
    "consultation",
    expect.objectContaining({
      fullName: "Test Student",
      preferredTime: "Morning Batch",
    }),
  );
  await user.keyboard("{Escape}");
  expect(screen.queryByPlaceholderText("Enter Your Name")).toBeNull();
});
test("eligibility English-test controls follow the selection and consent is required", async () => {
  open("/abroadstudy-enroll");
  await screen.findByRole("button", { name: "Submit & Check My Eligibility" });
  const type = document.querySelector<HTMLSelectElement>("[name=testType]")!;
  expect(type.disabled).toBe(true);
  fireEvent.change(document.querySelector("[name=takenTest]")!, {
    target: { value: "Yes" },
  });
  expect(type.disabled).toBe(false);
  expect((screen.getByRole("checkbox") as HTMLInputElement).required).toBe(
    true,
  );
});
test("certificate verification does not report success when records are missing", async () => {
  vi.mocked(submitRequest).mockRejectedValueOnce(new Error("Unavailable"));
  const user = userEvent.setup();
  open("/computeracademy-verification");
  const button = await screen.findByRole("button", { name: "Verify" });
  expect((button as HTMLButtonElement).disabled).toBe(true);
  await user.type(
    screen.getByPlaceholderText("PCM-2026-0000"),
    "PCM-2026-1234",
  );
  expect((button as HTMLButtonElement).disabled).toBe(false);
  await user.click(button);
  await screen.findByRole("alert");
  expect(screen.queryByText(/^Certificate verified/)).toBeNull();
  expect(
    (screen.getByPlaceholderText("PCM-2026-0000") as HTMLInputElement).value,
  ).toBe("PCM-2026-1234");
});
test("academy mobile navigation opens and keeps its layout", async () => {
  const user = userEvent.setup();
  open("/computeracademy-verification");
  await screen.findByRole("heading", { name: "Credential Verification" });
  const toggle = screen.getByRole("button", { name: "Toggle menu" });
  await user.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  const menu = toggle
    .closest("nav")!
    .querySelector<HTMLElement>(".md\\:hidden.overflow-hidden")!;
  expect(menu.style.maxHeight).toBe("1000px");
});
test("canonical stays unique and follows route changes without query strings", async () => {
  const user = userEvent.setup();
  open("/computeracademy-courses?campaign=test");
  await screen.findByRole("heading", { name: "Our Training Programs" });
  expect(document.querySelectorAll("link[rel=canonical]")).toHaveLength(1);
  expect(
    document.querySelector("link[rel=canonical]")?.getAttribute("href"),
  ).toBe("https://pocomat.com/computeracademy-courses");
  await user.click(
    screen.getByRole("button", {
      name: "View syllabus for Accounting Courses",
    }),
  );
  await screen.findByRole("heading", { name: "Accounting Courses", level: 1 });
  expect(
    document.querySelector("link[rel=canonical]")?.getAttribute("href"),
  ).toBe("https://pocomat.com/computeracademy-course/accounting-courses");
});
