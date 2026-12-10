import { test, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { readFileSync } from "node:fs";
import path from "node:path";

// The list cache lives in the module, so each test loads fresh modules.
beforeEach(() => vi.resetModules());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
const backendTeam = JSON.parse(
  readFileSync(path.resolve("../../Pocomat-Backend/content/team.json"), "utf8"),
);
const catalogue = JSON.parse(
  readFileSync(path.resolve("../../Pocomat-Backend/content/catalogue.json"), "utf8"),
);
function api(team: unknown[] | "offline") {
  return vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => {
    if (String(url).endsWith("/wd-team")) {
      if (team === "offline") throw new Error("offline");
      return { ok: true, json: async () => team } as Response;
    }
    return { ok: true, json: async () => ({ revision: 0, pages: {} }) } as Response;
  });
}

test("the website's original team is the same list the backend copies", async () => {
  const { ORIGINAL_TEAM } = await import("../src/content/team");
  // The website keeps the design's exact text (some roles end in spaces); the backend stores it trimmed.
  expect(
    ORIGINAL_TEAM.map((m) => [m.name.trim(), m.role.trim(), m.specialization?.trim(), m.image]),
  ).toEqual(backendTeam.map((m: Record<string, string>) => [m.name, m.role, m.specialization, m.image]));
});

test("while the Team list is empty, the page looks exactly like the original design", async () => {
  const fetcher = api([]);
  const { default: TeamPage } = await import("../src/Components/pages/TeamPage");
  const { container } = render(
    <MemoryRouter>
      <main>
        <TeamPage />
      </main>
    </MemoryRouter>,
  );
  await waitFor(() => expect(fetcher).toHaveBeenCalledWith("/api/wd-team", { credentials: "omit" }));
  const main = container.querySelector("main")!;
  expect(main.querySelectorAll("h3")).toHaveLength(12);
  expect(main.querySelector("[data-managed]")).toBeNull();
  // Every page-editor field of the Team page still finds its element, with the same value.
  const page = catalogue.find((p: { path: string }) => p.path === "/pocomatdevineers-team");
  for (const field of page.fields) {
    const el = main.querySelector(field.selector);
    expect(el, field.label).not.toBeNull();
    const value =
      field.attribute === "text"
        ? el!.textContent
        : field.attribute.startsWith("textNode:")
          ? [...el!.childNodes].filter((n) => n.nodeType === 3)[Number(field.attribute.split(":")[1])]?.nodeValue
          : el!.getAttribute(field.attribute);
    expect(value?.trim(), field.label).toBe(field.value.trim());
  }
});

test("members from the admin list are shown in the same card design", async () => {
  api([
    { _id: "1", name: "Ram Bahadur Thapa", role: "Developer", specialization: "React", image: "https://res.cloudinary.com/demo/image/upload/v1/Pocomat%20Web%20Devineers/ram.png" },
    { _id: "2", name: "Sita Rai", role: "Designer", specialization: "", image: "" },
  ]);
  const { TeamGrid } = await import("../src/content/team");
  const { container } = render(<TeamGrid />);
  const photo = (await screen.findByAltText("Ram Bahadur Thapa portrait")) as HTMLImageElement;
  // Cloudinary photo: square, cropped around the face, compressed.
  expect(photo.getAttribute("src")).toBe(
    "https://res.cloudinary.com/demo/image/upload/c_fill,g_face,w_320,h_320,f_auto,q_auto/v1/Pocomat%20Web%20Devineers/ram.png",
  );
  // No photo: initials in the circle, and no empty specialization chip.
  expect(screen.getByRole("img", { name: "Sita Rai portrait" }).textContent).toBe("SR");
  expect(container.querySelectorAll(".bg-green-50.rounded-full")).toHaveLength(1);
  expect(screen.queryByText("Ashim Shrestha")).toBeNull();
  // The page editor leaves these cards alone; they are edited in the Team tab.
  expect(container.querySelector("[data-managed='team']")).not.toBeNull();
});

test("a photo that fails to load shows initials; the home page shows the first 3", async () => {
  api([
    { _id: "1", name: "Hari", role: "SEO", image: "/uploads/missing.png" },
    { _id: "2", name: "Gita", role: "Dev" },
    { _id: "3", name: "Kiran", role: "Dev" },
    { _id: "4", name: "Bina", role: "Dev" },
  ]);
  const { TeamGrid } = await import("../src/content/team");
  render(<TeamGrid limit={3} />);
  const photo = await screen.findByAltText("Hari portrait");
  photo.dispatchEvent(new Event("error"));
  await waitFor(() => expect(screen.queryByAltText("Hari portrait")).toBeNull());
  expect(screen.getByRole("img", { name: "Hari portrait" }).textContent).toBe("H");
  expect(screen.getAllByRole("heading")).toHaveLength(3);
  expect(screen.queryByText("Bina")).toBeNull();
});

test("the API being down keeps the original team", async () => {
  const fetcher = api("offline");
  const { TeamGrid } = await import("../src/content/team");
  render(<TeamGrid limit={3} />);
  await waitFor(() => expect(fetcher).toHaveBeenCalled());
  expect(screen.getByText("Ashim Shrestha")).toBeTruthy();
  expect(screen.getAllByRole("heading")).toHaveLength(3);
});

test("teamPhoto only changes plain Cloudinary image links", async () => {
  const { teamPhoto, initials } = await import("../src/content/team");
  expect(teamPhoto("/assets/reference/a.jpg")).toBe("/assets/reference/a.jpg");
  expect(teamPhoto("https://res.cloudinary.com/x/image/upload/c_scale,w_100/a.jpg")).toBe(
    "https://res.cloudinary.com/x/image/upload/c_scale,w_100/a.jpg",
  );
  expect(teamPhoto("https://res.cloudinary.com/x/raw/upload/v1/a.pdf")).toContain("/raw/upload/v1/");
  expect(initials("  ayush rana magar ")).toBe("AR");
});
