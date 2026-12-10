import { test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  ContentProvider,
  ManagedCollection,
  toItem,
} from "../src/content/ContentProvider";
test("published items from the API replace the original section", async () => {
  const fetcher = vi.spyOn(globalThis, "fetch").mockImplementation(
    async (url) =>
      ({
        ok: true,
        json: async () =>
          String(url).endsWith("/ca-news")
            ? [
                {
                  _id: "1",
                  title: "New workshop",
                  description: "Details about the workshop.",
                  tag: "Events",
                  date: "2026-07-23T00:00:00.000Z",
                },
              ]
            : { revision: 1, pages: {} },
      }) as Response,
  );
  render(
    <MemoryRouter initialEntries={["/computeracademy-news"]}>
      <ContentProvider>
        <ManagedCollection
          section="academy"
          kind="news"
          fallback={<p>Original content</p>}
        />
      </ContentProvider>
    </MemoryRouter>,
  );
  expect(
    await screen.findByRole("heading", { name: "New workshop" }),
  ).toBeTruthy();
  expect(screen.queryByText("Original content")).toBeNull();
  expect(screen.getByText("Events")).toBeTruthy();
  expect(fetcher).toHaveBeenCalledWith("/api/ca-news", { credentials: "omit" });
  fetcher.mockRestore();
});
test("the original section stays when nothing is published or the API is down", async () => {
  const fetcher = vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => {
    if (String(url).endsWith("/wd-team")) throw new Error("offline");
    return { ok: true, json: async () => [] } as unknown as Response;
  });
  render(
    <MemoryRouter initialEntries={["/team"]}>
      <ManagedCollection section="devineers" kind="team" fallback={<p>Original team</p>} />
      <ManagedCollection section="study" kind="downloads" fallback={<p>Original downloads</p>} />
    </MemoryRouter>,
  );
  await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(2));
  expect(screen.getByText("Original team")).toBeTruthy();
  expect(screen.getByText("Original downloads")).toBeTruthy();
  fetcher.mockRestore();
});
test("every model is turned into a readable card", () => {
  expect(toItem("team", { _id: "1", name: "Ashim", role: "Branch Chief", linkedin: "https://l.in/a" })).toMatchObject({ title: "Ashim", subtitle: "Branch Chief", url: "https://l.in/a", urlLabel: "LinkedIn" });
  expect(toItem("downloads", { _id: "2", name: "Typing", link: "/uploads/t.pdf" })).toMatchObject({ title: "Typing", url: "/uploads/t.pdf" });
  expect(toItem("testimonials", { _id: "3", name: "Sita", text: "Great", rating: 4 })).toMatchObject({ title: "Sita", description: "Great", facts: ["★★★★"] });
  expect(toItem("courses", { _id: "4", title: "Diploma", overview: "One year", duration: "12 months", highlights: ["Excel"], curriculum: [{ step: "1", title: "Basics" }] })).toMatchObject({ facts: ["Duration: 12 months"], list: ["Excel", "1. Basics"] });
  expect(toItem("portfolio", { _id: "5", title: "Shop", liveUrl: "https://shop.example", tech: ["React", "Node"] })).toMatchObject({ url: "https://shop.example", facts: ["React · Node"] });
  expect(toItem("services", { _id: "6", title: "Logo design", description: "Brand marks" })).toMatchObject({ title: "Logo design" });
});
test("page overrides update text safely and keep canonical tags intact", async () => {
  const fetcher = vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok: true,
    json: async () => ({
      revision: 1,
      pages: {
        "/computeracademy-about": {
          fields: { "h1:0:text": "<script>plain text</script>" },
          targets: {
            "h1:0:text": { selector: "h1:nth-child(1)", attribute: "text" },
          },
        },
      },
      collections: {},
    }),
  } as Response);
  render(
    <MemoryRouter initialEntries={["/computeracademy-about"]}>
      <ContentProvider>
        <div id="root">
          <main>
            <h1>Original heading</h1>
          </main>
        </div>
      </ContentProvider>
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByRole("heading").textContent).toBe(
      "<script>plain text</script>",
    ),
  );
  expect(document.querySelector("#root script")).toBeNull();
  fetcher.mockRestore();
});
test("mixed heading text edits preserve the styled span and restore the original", async () => {
  let content = {
    revision: 1,
    pages: {
      "/computeracademy-about": {
        fields: { "h1:0:textNode:0": "New prefix " },
        targets: {
          "h1:0:textNode:0": {
            selector: "h1:nth-child(1)",
            attribute: "textNode:0",
          },
        },
      },
    },
    collections: {},
  };
  const fetcher = vi
    .spyOn(globalThis, "fetch")
    .mockImplementation(
      async () => ({ ok: true, json: async () => content }) as Response,
    );
  render(
    <MemoryRouter initialEntries={["/computeracademy-about"]}>
      <ContentProvider>
        <div id="root">
          <main>
            <h1>
              Original prefix <span>Styled accent</span>
            </h1>
          </main>
        </div>
      </ContentProvider>
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByRole("heading").textContent).toBe(
      "New prefix Styled accent",
    ),
  );
  expect(screen.getByText("Styled accent").tagName).toBe("SPAN");
  content = { revision: 2, pages: {}, collections: {} };
  window.dispatchEvent(new Event("focus"));
  await waitFor(() =>
    expect(screen.getByRole("heading").textContent).toBe(
      "Original prefix Styled accent",
    ),
  );
  fetcher.mockRestore();
});
