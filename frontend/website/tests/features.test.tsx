// New features: application status page, "Check status" link after a form,
// course search, and download links that open Cloudinary files in a new tab.
import { test, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AxiosError, type AxiosResponse } from "axios";
import App from "../src/App";
import { ManagedCollection, isExternal, searchText, toItem } from "../src/content/ContentProvider";
import { stepsFor } from "../src/Components/pages/ApplicationStatusPage";
import { checkStatus, submitRequest } from "../src/lib/apiClient/api";
import { ROUTES } from "../src/routes/path";

vi.mock("../src/lib/apiClient/api", async (original) => ({
  ...(await original<typeof import("../src/lib/apiClient/api")>()),
  checkStatus: vi.fn(),
  submitRequest: vi.fn(),
}));
const mockedStatus = vi.mocked(checkStatus);
const mockedSubmit = vi.mocked(submitRequest);
const REF = "6750f1c2a9b3e4d5f6a7b8c9";

const open = (route: string) =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );

// Serves one list from the fake API; every other address gets an empty answer.
function serve(endpoint: string, list: unknown[]) {
  return vi.spyOn(globalThis, "fetch").mockImplementation(
    async (url) =>
      ({
        ok: true,
        json: async () => (String(url).endsWith(endpoint) ? list : { revision: 0, pages: {} }),
      }) as Response,
  );
}

test("status page: reference comes from the link, email is typed, progress is shown", async () => {
  mockedStatus.mockResolvedValue({
    reference: REF,
    kind: "Enrollment",
    section: "academy",
    sectionName: "Computer Academy",
    status: "pending",
    course: "Accounting Courses",
    submittedAt: "2026-12-01T10:00:00.000Z",
  });
  const user = userEvent.setup();
  open("/application-status?ref=" + REF);
  const reference = (await screen.findByLabelText("Reference number")) as HTMLInputElement;
  expect(reference.value).toBe(REF);
  await user.type(screen.getByLabelText("Email address"), "student@example.com");
  await user.click(screen.getByRole("button", { name: "Check status" }));
  expect(mockedStatus).toHaveBeenCalledWith(REF, "student@example.com");
  const card = await screen.findByRole("region", { name: "Application status" });
  expect(within(card).getByRole("heading", { name: "Enrollment: Accounting Courses" })).toBeTruthy();
  expect(within(card).getByText("Under review").closest("li")?.getAttribute("aria-current")).toBe("step");
  expect(within(card).getByRole("status").textContent).toMatch(/waiting for review/);
  expect(within(card).getByRole("link", { name: /Contact Computer Academy/ }).getAttribute("href")).toBe(
    "/computeracademy-contact",
  );
});

test("status page: the server's 'not found' message is shown", async () => {
  mockedStatus.mockRejectedValue(
    new AxiosError("Not found", "ERR_BAD_REQUEST", undefined, undefined, {
      status: 404,
      data: { message: "We could not find a request with this reference and email address." },
    } as AxiosResponse),
  );
  const user = userEvent.setup();
  open("/application-status");
  await user.type(await screen.findByLabelText("Reference number"), REF);
  await user.type(screen.getByLabelText("Email address"), "wrong@example.com");
  await user.click(screen.getByRole("button", { name: "Check status" }));
  expect((await screen.findByRole("alert")).textContent).toMatch(/could not find a request/);
  expect(screen.queryByRole("region", { name: "Application status" })).toBeNull();
});

test("tracker steps for every status", () => {
  const states = (s: Parameters<typeof stepsFor>[0]) => stepsFor(s).map((x) => x.state).join(",");
  expect(states("pending")).toBe("done,current,todo");
  expect(states("accepted")).toBe("done,done,done");
  expect(states("rejected")).toBe("done,done,stopped");
  expect(states("received")).toBe("done,current,todo");
  expect(states("seen")).toBe("done,done,current");
});

test("after sending a form with an email, the message links to the status page", async () => {
  mockedSubmit.mockResolvedValue({ success: true, reference: REF });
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
    await user.type(screen.getByLabelText(new RegExp("^" + label + "$", "i")), value);
  await user.click(screen.getByRole("button", { name: "Send Message" }));
  const message = await screen.findByRole("status");
  expect(message.textContent).toContain(REF);
  expect(message.textContent).toContain("We also emailed you a receipt.");
  expect(within(message).getByRole("link", { name: /Check status/ }).getAttribute("href")).toBe(
    "/application-status?ref=" + REF,
  );
});

const courses = [
  { _id: "c1", title: "Accounting Courses", category: "Finance", overview: "Tally and bookkeeping.", duration: "3 Months" },
  { _id: "c2", title: "Graphic Design", category: "Design", overview: "Photoshop and Illustrator.", duration: "2 Months" },
  { _id: "c3", title: "Database Management", category: "IT", overview: "SQL and Oracle.", highlights: ["Normalization"] },
];

test("course search filters by any words in the card and can be cleared", async () => {
  const fetcher = serve("/ca-courses", courses);
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <ManagedCollection section="academy" kind="courses" fallback={<p>Original</p>} />
    </MemoryRouter>,
  );
  const search = await screen.findByRole("searchbox", { name: "Search courses" });
  expect(screen.getByText("3 of 3 courses")).toBeTruthy();
  await user.type(search, "tally");
  expect(screen.getByText("1 of 3 courses")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Accounting Courses" })).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "Graphic Design" })).toBeNull();
  // Words can match different parts: "normalization" is a topic, "sql" is in the description.
  await user.clear(search);
  await user.type(search, "SQL normalization");
  expect(screen.getByRole("heading", { name: "Database Management" })).toBeTruthy();
  await user.clear(search);
  await user.type(search, "cooking");
  expect(screen.getByText(/No courses match/)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Show all courses" }));
  expect(screen.getAllByRole("article")).toHaveLength(3);
  fetcher.mockRestore();
});

test("other lists (news) have no search box", async () => {
  const fetcher = serve("/wd-news", [{ _id: "n1", title: "Holiday", description: "Closed on Friday." }]);
  render(
    <MemoryRouter>
      <ManagedCollection section="devineers" kind="news" fallback={<p>Original</p>} />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Holiday" });
  expect(screen.queryByRole("searchbox")).toBeNull();
  fetcher.mockRestore();
});

test("Cloudinary downloads open in a new tab; files on our own site still download", async () => {
  const fetcher = serve("/wd-downloads", [
    { _id: "d1", name: "Brochure", link: "https://res.cloudinary.com/demo/raw/upload/v1/brochure.pdf" },
    { _id: "d2", name: "Syllabus", link: "/uploads/syllabus.pdf" },
  ]);
  render(
    <MemoryRouter>
      <ManagedCollection section="devineers" kind="downloads" fallback={<p>Original</p>} />
    </MemoryRouter>,
  );
  await screen.findByRole("heading", { name: "Brochure" });
  const [cloud, local] = screen.getAllByRole("link", { name: /Download file/ });
  expect(cloud.getAttribute("target")).toBe("_blank");
  expect(cloud.getAttribute("rel")).toBe("noopener noreferrer");
  expect(cloud.hasAttribute("download")).toBe(false);
  expect(local.hasAttribute("download")).toBe(true);
  expect(local.getAttribute("target")).toBeNull();
  fetcher.mockRestore();
});

test("isExternal and searchText helpers", () => {
  expect(isExternal("https://res.cloudinary.com/x.pdf")).toBe(true);
  expect(isExternal("//cdn.example.com/x.pdf")).toBe(true);
  expect(isExternal("/uploads/x.pdf")).toBe(false);
  const text = searchText(toItem("courses", courses[2]));
  expect(text).toContain("database management");
  expect(text).toContain("normalization");
});
