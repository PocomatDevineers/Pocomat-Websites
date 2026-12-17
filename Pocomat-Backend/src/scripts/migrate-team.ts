// npm run migrate:team [-- --dry-run]
// Idempotent migration from string `role`/`tier` on WDTeamMember to TeamGroup + TeamRole (`roleId`).
// Preserves existing `role`, `tier`, and `status` fields on WDTeamMember for easy rollback.
import "dotenv/config";
import { loadConfig } from "../config.js";
import { connectDatabase, disconnectDatabase } from "../db.js";
import { TeamGroup, TeamRole, WDTeamMember } from "../models/content.js";

export const DEFAULT_TEAM_GROUPS = [
  { name: "Leadership", order: 1, layout: "spotlight" as const, visible: true },
  { name: "Senior & Leads", order: 2, layout: "grid" as const, visible: true },
  { name: "Developer", order: 3, layout: "grid" as const, visible: true },
  { name: "Design & Creative", order: 4, layout: "grid" as const, visible: true },
  { name: "SEO & Marketing", order: 5, layout: "grid" as const, visible: true },
  { name: "Support Desk Team", order: 6, layout: "grid" as const, visible: true },
] as const;

export type SeedGroupName = (typeof DEFAULT_TEAM_GROUPS)[number]["name"];

export function resolveTierForMigration(member: {
  role?: string;
  tier?: string;
  specialization?: string;
}): { group: SeedGroupName; byFallback: boolean } {
  const explicit = member.tier?.trim();
  if (explicit === "Engineering") return { group: "Developer", byFallback: false };
  if (explicit === "Core Team") return { group: "Support Desk Team", byFallback: false };
  if (
    explicit &&
    explicit !== "Auto (from role)" &&
    DEFAULT_TEAM_GROUPS.some((g) => g.name === explicit)
  ) {
    return { group: explicit as SeedGroupName, byFallback: false };
  }

  const text = `${member.role || ""} ${member.specialization || ""}`;
  if (/\b(ceo|cto|coo|cfo|cmo|md|managing director|founder|co-founder|chief|director|president|vp)\b/i.test(text)) {
    return { group: "Leadership", byFallback: false };
  }
  if (/\b(senior|sr\.?|lead|principal|architect|manager|head|supervisor)\b/i.test(text)) {
    return { group: "Senior & Leads", byFallback: false };
  }
  if (/\b(developer|engineer|programmer|coder|fullstack|full-stack|mern|backend|frontend|devops|qa|tester)\b/i.test(text)) {
    return { group: "Developer", byFallback: false };
  }
  if (/\b(designer|design|ui\/ux|ui|ux|editor|creative|illustrator|animator|content creator)\b/i.test(text)) {
    return { group: "Design & Creative", byFallback: false };
  }
  if (/\b(seo|marketing|social media|growth|strategist)\b/i.test(text)) {
    return { group: "SEO & Marketing", byFallback: false };
  }
  return { group: "Support Desk Team", byFallback: true };
}

export function inferRoleRank(group: SeedGroupName, roleTitle: string): number {
  if (group === "Leadership") {
    if (/\b(ceo|founder|co-founder|managing director|md|chief|president)\b/i.test(roleTitle)) return 1;
    if (/\bcto\b/i.test(roleTitle)) return 2;
    if (/\bcoo\b/i.test(roleTitle)) return 3;
    if (/\b(cfo|cmo|director|vp)\b/i.test(roleTitle)) return 4;
    return 5;
  }
  if (group === "Senior & Leads") {
    if (/\b(principal|architect)\b/i.test(roleTitle)) return 1;
    if (/\b(senior|sr\.?)\b/i.test(roleTitle)) return 2;
    if (/\b(lead|head)\b/i.test(roleTitle)) return 3;
    if (/\b(manager|supervisor)\b/i.test(roleTitle)) return 4;
    return 5;
  }
  return 1;
}

export interface MigrationReport {
  dryRun: boolean;
  groupsCreated: string[];
  rolesCreated: { title: string; group: string; rank: number }[];
  memberships: {
    memberId: string;
    name: string;
    rawRole: string;
    assignedRole: string;
    assignedGroup: string;
    rank: number;
    skipped: boolean;
    unassigned?: boolean;
  }[];
  warnings: {
    emptyRole: { memberId: string; name: string }[];
    fallbackSupportDesk: { memberId: string; name: string; rawRole: string }[];
    missingGroup: { memberId: string; name: string; rawRole: string; expectedGroup: string }[];
    conflictingRoles: {
      title: string;
      variants: { memberId: string; name: string; group: string; rank: number }[];
    }[];
  };
}

export async function migrateTeam(options: { dryRun?: boolean } = {}): Promise<MigrationReport> {
  const dryRun = !!options.dryRun;
  const groupsCreated: string[] = [];
  const rolesCreated: { title: string; group: string; rank: number }[] = [];
  const memberships: MigrationReport["memberships"] = [];
  const emptyRole: MigrationReport["warnings"]["emptyRole"] = [];
  const fallbackSupportDesk: MigrationReport["warnings"]["fallbackSupportDesk"] = [];
  const missingGroup: MigrationReport["warnings"]["missingGroup"] = [];

  const existingGroups = await TeamGroup.find()
    .sort({ order: 1, createdAt: 1 })
    .lean<{ _id: any; name: string; order: number }[]>();
  const allGroups: { _id: any; name: string; order: number }[] = [...existingGroups];
  const groupByKey = new Map<string, { _id: any; name: string; order: number }>(
    allGroups.map((g) => [g.name.trim().toLowerCase(), g]),
  );

  // Seed default groups only when no groups exist yet so admin renames/deletes are respected.
  if (existingGroups.length === 0) {
    for (const seed of DEFAULT_TEAM_GROUPS) {
      const key = seed.name.toLowerCase();
      groupsCreated.push(seed.name);
      if (!dryRun) {
        const created = await TeamGroup.create(seed);
        const entry = { _id: created._id, name: created.name, order: created.order };
        allGroups.push(entry);
        groupByKey.set(key, entry);
      } else {
        const entry = { _id: `dry:${key}`, name: seed.name, order: seed.order };
        allGroups.push(entry);
        groupByKey.set(key, entry);
      }
    }
  }

  const existingRoles = await TeamRole.find().lean<{ _id: any; title: string; group: any; rank: number }[]>();
  const roleByGroupAndTitle = new Map<string, { _id: any; title: string; group: any; rank: number }>(
    existingRoles.map((r) => [`${String(r.group)}::${r.title.trim().toLowerCase()}`, r]),
  );

  const members = await WDTeamMember.find().sort({ createdAt: 1 }).lean<any[]>();
  const seenByLowerTitle = new Map<
    string,
    { memberId: string; name: string; group: string; rank: number }[]
  >();

  for (const m of members) {
    const memberId = String(m._id);
    const rawRole = typeof m.role === "string" ? m.role.trim() : "";
    if (!rawRole) {
      emptyRole.push({ memberId, name: m.name });
    }

    // Already has a roleId: never overwrite existing roleId values.
    if (m.roleId) {
      const existing = existingRoles.find((r) => String(r._id) === String(m.roleId));
      const groupDoc = existing ? existingGroups.find((g) => String(g._id) === String(existing.group)) : undefined;
      memberships.push({
        memberId,
        name: m.name,
        rawRole,
        assignedRole: existing?.title || rawRole || String(m.roleId),
        assignedGroup: groupDoc?.name || (existing ? String(existing.group) : "Unresolved"),
        rank: existing?.rank ?? 0,
        skipped: true,
      });
      continue;
    }

    const { group: groupName, byFallback } = resolveTierForMigration({
      role: rawRole,
      tier: m.tier,
      specialization: m.specialization,
    });
    if (byFallback) {
      fallbackSupportDesk.push({ memberId, name: m.name, rawRole });
    }

    const assignedRoleTitle = rawRole || "Support Team Member";
    const groupDoc = groupByKey.get(groupName.toLowerCase());
    let roleDoc: { _id: any; title: string; group: any; rank: number } | undefined;
    let resolvedGroupName = groupDoc?.name;

    if (groupDoc) {
      const rank = inferRoleRank(groupName, assignedRoleTitle);
      const list = seenByLowerTitle.get(assignedRoleTitle.toLowerCase()) || [];
      list.push({ memberId, name: m.name, group: groupDoc.name, rank });
      seenByLowerTitle.set(assignedRoleTitle.toLowerCase(), list);

      const roleKey = `${String(groupDoc._id)}::${assignedRoleTitle.toLowerCase()}`;
      roleDoc = roleByGroupAndTitle.get(roleKey);
      if (!roleDoc) {
        rolesCreated.push({ title: assignedRoleTitle, group: groupDoc.name, rank });
        if (!dryRun) {
          const created = await TeamRole.create({
            title: assignedRoleTitle,
            group: groupDoc._id,
            rank,
          });
          roleDoc = { _id: created._id, title: created.title, group: created.group, rank: created.rank };
        } else {
          roleDoc = { _id: `dry:${roleKey}`, title: assignedRoleTitle, group: groupDoc._id, rank };
        }
        roleByGroupAndTitle.set(roleKey, roleDoc);
      }
    } else {
      // Default group no longer exists by name: match an existing TeamRole by title if unambiguous.
      const matchingRoles = existingRoles.filter(
        (r) => r.title.trim().toLowerCase() === assignedRoleTitle.toLowerCase(),
      );
      if (matchingRoles.length === 1) {
        roleDoc = matchingRoles[0];
        resolvedGroupName =
          allGroups.find((g) => String(g._id) === String(roleDoc!.group))?.name ||
          String(roleDoc.group);
      } else {
        missingGroup.push({
          memberId,
          name: m.name,
          rawRole,
          expectedGroup: groupName,
        });
        console.warn(
          `WARNING — Could not assign roleId for "${m.name}": group "${groupName}" does not exist and no matching TeamRole was found.`,
        );
        memberships.push({
          memberId,
          name: m.name,
          rawRole,
          assignedRole: assignedRoleTitle,
          assignedGroup: `(missing: ${groupName})`,
          rank: 0,
          skipped: false,
          unassigned: true,
        });
        continue;
      }
    }

    if (!dryRun) {
      // Preserve existing `role`, `tier`, and `status` untouched; only attach `roleId`.
      await WDTeamMember.updateOne({ _id: m._id }, { $set: { roleId: roleDoc._id } });
    }

    memberships.push({
      memberId,
      name: m.name,
      rawRole,
      assignedRole: roleDoc.title,
      assignedGroup: resolvedGroupName!,
      rank: roleDoc.rank,
      skipped: false,
    });
  }

  const conflictingRoles: MigrationReport["warnings"]["conflictingRoles"] = [];
  for (const [lowerTitle, variants] of seenByLowerTitle.entries()) {
    const distinctTargets = new Set(variants.map((v) => `${v.group}::${v.rank}`));
    if (distinctTargets.size > 1) {
      conflictingRoles.push({ title: lowerTitle, variants });
    }
  }

  return {
    dryRun,
    groupsCreated,
    rolesCreated,
    memberships,
    warnings: {
      emptyRole,
      fallbackSupportDesk,
      missingGroup,
      conflictingRoles,
    },
  };
}

const isMain = process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/migrate-team.ts");
if (isMain) {
  const dryRun = process.argv.includes("--dry-run");
  try {
    await connectDatabase(loadConfig().mongoUri);
    const report = await migrateTeam({ dryRun });
    console.log(dryRun ? "=== DRY RUN (no changes written) ===" : "=== TEAM MIGRATION COMPLETE ===");
    console.log("Groups created:", report.groupsCreated.length ? report.groupsCreated : "none");
    console.log("Roles created:", report.rolesCreated.length ? report.rolesCreated : "none");
    console.table(
      report.memberships.map((m) => ({
        name: m.name,
        rawRole: m.rawRole || "(empty)",
        group: m.assignedGroup,
        role: m.assignedRole,
        rank: m.rank,
        action: m.unassigned
          ? "unassigned (missing group)"
          : m.skipped
            ? "skip (already linked)"
            : dryRun
              ? "would link"
              : "linked",
      })),
    );
    if (report.warnings.emptyRole.length) {
      console.warn("WARNING — Members with empty role:", report.warnings.emptyRole);
    }
    if (report.warnings.fallbackSupportDesk.length) {
      console.warn("WARNING — Members falling into Support Desk Team by fallback:", report.warnings.fallbackSupportDesk);
    }
    if (report.warnings.missingGroup.length) {
      console.warn("WARNING — Members left unassigned due to missing group:", report.warnings.missingGroup);
    }
    if (report.warnings.conflictingRoles.length) {
      console.warn("WARNING — Same role title with different ranks or groups:", JSON.stringify(report.warnings.conflictingRoles, null, 2));
    }
  } finally {
    await disconnectDatabase();
  }
}
