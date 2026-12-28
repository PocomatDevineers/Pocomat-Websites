import test from "node:test";
import assert from "node:assert/strict";
import {
  ORIGINAL_GROUPS,
  fetchTeamGroups,
  findMemberByParam,
  getMemberParam,
  resolveTeamViewState,
  selectHomeTeamMembers,
  teamCardVariant,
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

test("TeamCard variant: all employees including interns and web developers use the detailed card", () => {
  assert.equal(teamCardVariant("Intern"), "detailed");
  assert.equal(teamCardVariant("Web Developer"), "detailed");
  assert.equal(teamCardVariant("Senior Developer"), "detailed");
});

test("employee profile lookup matches by _id, slug+suffix, and plain name slug", () => {
  const groups = [
    {
      _id: "g1",
      name: "Leadership",
      order: 1,
      layout: "spotlight",
      members: [
        { _id: "65f1a2b3c4d5e6f708112233", name: "Raj Kumar Gurung", role: "CEO" },
      ],
    },
    {
      _id: "g2",
      name: "Developer",
      order: 2,
      layout: "grid",
      members: [
        { _id: "65f1a2b3c4d5e6f708998877", name: "Aditya Karki", role: "Senior Developer" },
      ],
    },
  ];

  const param = getMemberParam(groups[1].members[0]);
  assert.equal(param, "aditya-karki-998877");
  assert.equal(findMemberByParam(groups, param)?.member.name, "Aditya Karki");
  assert.equal(findMemberByParam(groups, "65f1a2b3c4d5e6f708112233")?.member.name, "Raj Kumar Gurung");
  assert.equal(findMemberByParam(groups, "raj-kumar-gurung")?.group.name, "Leadership");
  assert.equal(findMemberByParam(groups, "unknown-person"), null);
});

test("selectHomeTeamMembers(4) prioritizes CEO, COO, and 2 Senior Developers", () => {
  const groups = [
    {
      _id: "g1",
      name: "Leadership",
      order: 1,
      layout: "spotlight",
      members: [
        { name: "Alice", role: "Branch Manager", featured: true },
        { name: "Bob", role: "CEO", featured: true },
        { name: "Carol", role: "COO", featured: false },
      ],
    },
    {
      _id: "g2",
      name: "Engineering",
      order: 2,
      layout: "grid",
      members: [
        { name: "Dave", role: "Junior Developer", featured: true },
        { name: "Eve", role: "Senior Developer", featured: false },
        { name: "Frank", role: "Senior Full-Stack Developer", featured: false },
        { name: "Grace", role: "Senior Developer", featured: true },
      ],
    },
  ];

  const picked = selectHomeTeamMembers(groups, 4);
  assert.deepEqual(
    picked.map((m) => m.name),
    ["Bob", "Carol", "Eve", "Frank"],
  );
});
