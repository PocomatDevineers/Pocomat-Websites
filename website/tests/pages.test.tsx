import { describe, test, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { readFileSync } from "node:fs";
import path from "node:path";
import App from "../src/App";
import { ROUTES, coursePath } from "../src/routes/path";
import { submitRequest } from "../src/lib/apiClient/api";

vi.mock("../src/lib/apiClient/api", () => ({ submitRequest: vi.fn() }));
const mockedSubmit = vi.mocked(submitRequest);
const courseNames = [
  ["web-development", "Web Development"],
  ["ui-ux-design", "UI/UX Design"],
  ["graphic-design", "Graphic Design"],
  ["seo-optimization", "SEO Optimization"],
  ["custom-app-dev", "Custom App Development"],
  ["ecommerce-solutions", "E-Commerce Solutions"],
];
const routes: [string, string, string][] = [
  ["home", ROUTES.HOME, "We Build Next-Gen"],
  ["about", ROUTES.ABOUT, "Crafting"],
  ["courses", ROUTES.COURSES, "Trending Training"],
  ["services", ROUTES.SERVICES, "Our Services"],
  ["team", ROUTES.TEAM, "Meet Our Team"],
  ["portfolio", ROUTES.PORTFOLIO, "Our Portfolio"],
  ["news", ROUTES.NEWS, "News & Notices"],
  ["contact", ROUTES.CONTACT, "Get in Touch"],
  ["enroll", ROUTES.ENROLL, "Enroll Now"],
  ["quote", ROUTES.QUOTE, "Request a Free Quote"],
  ...courseNames.map(
    ([slug, title]) =>
      ["course-" + slug, coursePath(slug), title] as [string, string, string],
  ),
];
const assets = JSON.parse(
  readFileSync(
    path.resolve(process.cwd(), "../reference-captures/assets.json"),
    "utf8",
  ),
) as { url: string; local: string }[];
const reverse = new Map(assets.map((a) => [a.local, a.url]));
const canonical = (url: string) =>
  reverse.get(url) || new URL(url, "https://pocomat.com").href;
function shape(main: Element) {
  return [...main.querySelectorAll("*")].map((element) => ({
    tag: element.tagName,
    class: element.getAttribute("class") || "",
    style:
      (element as HTMLElement).style?.cssText.replace(
        /url\(["']?([^"')]+)["']?\)/g,
        (_all, url) => `url(${canonical(url)})`,
      ) || "",
  }));
}
function open(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe("original page structure and classes", () => {
  test.each(routes)(
    "%s matches the captured reference",
    async (key, route, title) => {
      open(route);
      await screen.findByRole("heading", { name: new RegExp(title) });
      const capture = JSON.parse(
        readFileSync(
          path.resolve(process.cwd(), `../reference-captures/${key}.json`),
          "utf8",
        ),
      );
      const fragment = document.createElement("div");
      fragment.innerHTML = capture.html;
      const expected = fragment.querySelector("main")!;
      const actual = screen.getByRole("main");
      const a = shape(actual),
        b = shape(expected);
      expect(a.length).toBe(b.length);
      const different = a.findIndex(
        (value, index) => JSON.stringify(value) !== JSON.stringify(b[index]),
      );
      if (different >= 0)
        expect({ index: different, element: a[different] }).toEqual({
          index: different,
          element: b[different],
        });
      expect(actual.textContent?.replace(/\s+/g, " ")).toBe(
        expected.textContent?.replace(/\s+/g, " "),
      );
      expect(
        screen.getByRole("navigation", { name: "Main navigation" }),
      ).toBeTruthy();
      expect(screen.getByRole("contentinfo")).toBeTruthy();
    },
  );
});
test("unknown pages have a return link", async () => {
  open("/missing");
  await screen.findByRole("heading", { name: "Page not found" });
  expect(
    screen.getByRole("link", { name: "Back to Home" }).getAttribute("href"),
  ).toBe(ROUTES.HOME);
});
test("all eight course cards use the original parent-course destinations", async () => {
  const user = userEvent.setup();
  open(ROUTES.HOME);
  await screen.findByRole("heading", { name: /We Build Next-Gen/ });
  expect(
    screen.getAllByRole("button", { name: /View (full )?details for/ }),
  ).toHaveLength(8);
  await user.click(
    screen.getByRole("button", {
      name: "View details for Advanced Web Development",
    }),
  );
  expect(
    await screen.findByRole("heading", {
      name: "Web Development",
      exact: true,
    }),
  ).toBeTruthy();
});
test("service detail and return navigation preserve included features", async () => {
  const user = userEvent.setup();
  open(ROUTES.SERVICES);
  await screen.findByRole("heading", { name: "Our Services" });
  await user.click(screen.getByRole("button", { name: /Website Making/ }));
  expect(
    screen.getByRole("heading", { name: "Website Making", exact: true }),
  ).toBeTruthy();
  expect(screen.getByText("Free SSL certificate")).toBeTruthy();
  await user.click(
    screen.getByRole("button", { name: "Back to All Services" }),
  );
  expect(screen.getByRole("heading", { name: "Our Services" })).toBeTruthy();
});
test("portfolio categories retain the original empty state", async () => {
  const user = userEvent.setup();
  open(ROUTES.PORTFOLIO);
  await screen.findByRole("heading", { name: "Our Portfolio" });
  await user.click(
    screen.getByRole("button", { name: "Mobile Apps", exact: true }),
  );
  expect(
    screen.getByText("No projects found in this category yet."),
  ).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "PacificBarista" })).toBeNull();
});
test("course inquiry goes to the original contact page", async () => {
  const user = userEvent.setup();
  open(coursePath("web-development"));
  await screen.findByRole("heading", { name: "Web Development", exact: true });
  await user.click(screen.getByRole("button", { name: "Send Inquiry" }));
  expect(
    await screen.findByRole("heading", { name: /Get in Touch/ }),
  ).toBeTruthy();
});
test("FAQ expands and closes the previous question", async () => {
  const user = userEvent.setup();
  open(ROUTES.HOME);
  await screen.findByRole("heading", { name: /We Build Next-Gen/ });
  const first = screen.getByRole("button", {
    name: "What services does Web Devineers offer?",
  });
  await user.click(first);
  expect(first.getAttribute("aria-expanded")).toBe("true");
  await user.click(
    screen.getByRole("button", {
      name: "How long does it take to build a website?",
    }),
  );
  expect(first.getAttribute("aria-expanded")).toBe("false");
});
test("menu closes after navigation", async () => {
  const user = userEvent.setup();
  open(ROUTES.HOME);
  await screen.findByRole("heading", { name: /We Build Next-Gen/ });
  const menu = screen.getByRole("button", { name: "Toggle menu" });
  await user.click(menu);
  expect(menu.getAttribute("aria-expanded")).toBe("true");
  await user.click(
    within(screen.getByRole("navigation")).getAllByRole("link", {
      name: "About Us",
      exact: true,
    })[0],
  );
  await screen.findByRole("heading", { name: /Crafting/ });
  expect(
    screen
      .getByRole("button", { name: "Toggle menu" })
      .getAttribute("aria-expanded"),
  ).toBe("false");
});
test("contact form submits mapped fields and shows its saved reference", async () => {
  mockedSubmit.mockResolvedValue({ success: true, reference: "contact-test" });
  const user = userEvent.setup();
  open(ROUTES.CONTACT);
  await screen.findByRole("heading", { name: /Get in Touch/ });
  for (const [label, value] of [
    ["Full Name", "Test User"],
    ["Email Address", "test@example.com"],
    ["Phone Number", "9800000000"],
    ["Subject", "Course inquiry"],
    ["Message", "Please share the schedule."],
  ])
    await user.type(
      screen.getByLabelText(new RegExp("^" + label + "$", "i")),
      value,
    );
  await user.click(screen.getByRole("button", { name: "Send Message" }));
  expect(mockedSubmit).toHaveBeenCalledWith("contact", {
    fullName: "Test User",
    email: "test@example.com",
    phone: "9800000000",
    subject: "Course inquiry",
    message: "Please share the schedule.",
  });
  expect((await screen.findByRole("status")).textContent).toContain(
    "contact-test",
  );
});
test("enrollment sends its native form selections", async () => {
  mockedSubmit.mockResolvedValue({ success: true, reference: "enroll-test" });
  const user = userEvent.setup();
  open(ROUTES.ENROLL);
  await screen.findByRole("heading", { name: "Enroll Now" });
  for (const [label, value] of [
    ["Student Full Name", "Test Student"],
    ["Phone Number", "9800000000"],
    ["Email Address", "test@example.com"],
    ["Address", "Pokhara"],
  ])
    await user.type(
      screen.getByLabelText(new RegExp("^" + label + "$", "i")),
      value,
    );
  await user.selectOptions(
    screen.getByLabelText(/Education Qualification/i),
    "Bachelor's",
  );
  await user.selectOptions(
    screen.getByLabelText(/Course Selection/i),
    "Web Development",
  );
  await user.selectOptions(screen.getByLabelText(/Preferred Time/i), "Morning");
  await user.click(screen.getByRole("button", { name: "Submit Enrollment" }));
  await screen.findByRole("status");
  expect(mockedSubmit).toHaveBeenCalledWith(
    "enrollment",
    expect.objectContaining({
      course: "Web Development",
      preferredTime: "Morning",
      guardian: "",
      notes: "",
    }),
  );
});
test("quote form sends the selected project requirements", async () => {
  mockedSubmit.mockResolvedValue({ success: true, reference: "quote-test" });
  const user = userEvent.setup();
  open(ROUTES.QUOTE);
  await screen.findByRole("heading", { name: "Request a Free Quote" });
  for (const [label, value] of [
    ["Full Name", "Test Client"],
    ["Email Address", "test@example.com"],
    ["Phone", "9800000000"],
    ["Project Details", "Build our website."],
  ])
    await user.type(
      screen.getByLabelText(new RegExp("^" + label + "$", "i")),
      value,
    );
  await user.selectOptions(
    screen.getByLabelText(/Service Needed/i),
    "UI/UX Design",
  );
  await user.selectOptions(screen.getByLabelText(/^Budget$/i), "Not sure yet");
  await user.selectOptions(
    screen.getByLabelText(/Desired Timeline/i),
    "Flexible / Not sure",
  );
  await user.click(screen.getByRole("button", { name: "Get My Free Quote" }));
  await screen.findByRole("status");
  expect(mockedSubmit).toHaveBeenCalledWith(
    "quote",
    expect.objectContaining({
      service: "UI/UX Design",
      details: "Build our website.",
    }),
  );
});
test("an API failure preserves visitor input", async () => {
  mockedSubmit.mockRejectedValue(new Error("API unavailable"));
  const user = userEvent.setup();
  open(ROUTES.CONTACT);
  await screen.findByRole("heading", { name: /Get in Touch/ });
  for (const [label, value] of [
    ["Full Name", "Test User"],
    ["Subject", "Inquiry"],
    ["Message", "Keep this message."],
  ])
    await user.type(
      screen.getByLabelText(new RegExp("^" + label + "$", "i")),
      value,
    );
  await user.click(screen.getByRole("button", { name: "Send Message" }));
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(
    (screen.getByLabelText(/^Message$/i) as HTMLTextAreaElement).value,
  ).toBe("Keep this message.");
});

test("portfolio preview opens its observed website destination", async () => {
  const opened = vi.spyOn(window, "open").mockImplementation(() => null);
  const user = userEvent.setup();
  open(ROUTES.PORTFOLIO);
  await screen.findByRole("heading", { name: "Our Portfolio" });
  await user.click(screen.getByRole("img", { name: "PacificBarista preview" }));
  expect(opened).toHaveBeenCalledWith(
    "https://pacificbarista.com.np/",
    "_blank",
    "noopener,noreferrer",
  );
  opened.mockRestore();
});
