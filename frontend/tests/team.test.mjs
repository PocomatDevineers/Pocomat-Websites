import test from "node:test";
import assert from "node:assert/strict";
import {
  ORIGINAL_GROUPS,
  fetchTeamGroups,
  resolveTeamViewState,
} from "../src/website/content/teamState.ts";

test("TeamGrid state: uses ORIGINAL_GROUPS only when request fails", async () => {
  const networkFail = await fetchTeamGroups("/api", async () => {
    throw new Error("network down");
  });
  const failView = resolveTeamViewState(networkFail);
  assert.equal(failView.loading, false);
  assert.equal(failView.fromAdmin, false);
  assert.equal(failView.empty, false);
  assert.deepEqual(failView.groups, ORIGINAL_GROUPS);

  const serverError = await fetchTeamGroups(
    "/api",
    async () => new Response(JSON.stringify({ message: "error" }), { status: 500 }),
  );
  const errorView = resolveTeamViewState(serverError);
  assert.equal(errorView.fromAdmin, false);
  assert.deepEqual(errorView.groups, ORIGINAL_GROUPS);
});

test("TeamGrid state: successful empty groups response shows empty state instead of fallback", async () => {
  const emptyRes = await fetchTeamGroups(
    "/api",
    async () => new Response(JSON.stringify({ groups: [] }), { status: 200 }),
  );
  const emptyView = resolveTeamViewState(emptyRes);
  assert.equal(emptyView.loading, false);
  assert.equal(emptyView.fromAdmin, true);
  assert.equal(emptyView.empty, true);
  assert.deepEqual(emptyView.groups, []);
});

test("TeamGrid state: returns API groups when populated", async () => {
  const groups = [
    {
      _id: "g1",
      name: "Leadership",
      order: 1,
      layout: "spotlight",
      members: [{ name: "Ashim", role: "CEO", featured: true }],
    },
  ];
  const okRes = await fetchTeamGroups(
    "/api",
    async () => new Response(JSON.stringify({ groups }), { status: 200 }),
  );
  const okView = resolveTeamViewState(okRes);
  assert.equal(okView.loading, false);
  assert.equal(okView.fromAdmin, true);
  assert.equal(okView.empty, false);
  assert.deepEqual(okView.groups, groups);
});
