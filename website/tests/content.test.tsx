import { test, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  ContentProvider,
  ManagedCollection,
} from "../src/content/ContentProvider";
test("published collection renders on the public website", async () => {
  const fetcher = vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok: true,
    json: async () => ({
      revision: 1,
      pages: {},
      collections: {
        "academy:news": {
          managed: true,
          items: [
            {
              id: "1",
              title: "New workshop",
              description: "Details about the workshop.",
              status: "published",
            },
          ],
        },
      },
    }),
  } as Response);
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
  fetcher.mockRestore();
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
