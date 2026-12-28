export interface Member {
  _id?: string;
  name: string;
  role: string;
  roleId?: string;
  roleRank?: number;
  specialization?: string;
  experience?: string;
  bio?: string;
  skills?: string[];
  image?: string;
  linkedin?: string;
  instagram?: string;
  github?: string;
  website?: string;
  email?: string;
  order?: number;
  featured?: boolean;
}

export interface TeamGroupData {
  _id: string;
  name: string;
  order: number;
  layout: "spotlight" | "grid";
  members: Member[];
}

export type TeamFetchState =
  | { status: "loading"; groups: null }
  | { status: "loaded"; groups: TeamGroupData[] }
  | { status: "error"; groups: null };

export interface TeamViewState {
  loading: boolean;
  fromAdmin: boolean;
  empty: boolean;
  groups: TeamGroupData[];
}

export type TeamCardVariant = "detailed" | "minimal";

export function teamCardVariant(_role: string): TeamCardVariant {
  return "detailed";
}

// Built-in fallback groups shown only when fetching /api/wd-team fails.
export const ORIGINAL_GROUPS: TeamGroupData[] = [
  {
    _id: "fallback-leadership",
    name: "Leadership",
    order: 1,
    layout: "spotlight",
    members: [
      {
        name: "Ashim Shrestha",
        role: "Branch Chief",
        specialization: "Leadership",
        image: "/assets/reference/7e491f3f3c085a.jpg",
        featured: true,
      },
    ],
  },
  {
    _id: "fallback-senior",
    name: "Senior & Leads",
    order: 2,
    layout: "grid",
    members: [
      {
        name: "Manu",
        role: "Designer | Office Work Manager | Content Creator | Marketing Operator",
        specialization: "UI/UX",
        image: "/assets/reference/5987904a8001e7.jpg",
        featured: true,
      },
      {
        name: "Manju Chhetri",
        role: "Designer | Office Work Manager",
        specialization: "UI/UX",
        image: "/assets/reference/6bd4bbc77d54f8.jpg",
      },
      {
        name: "Manisha Shrestha",
        role: "Designer | Social Media Handler | Office Work Manager | Content Creator",
        specialization: "UI/UX",
        image: "/assets/reference/e12ef3624b3130.jpg",
      },
    ],
  },
  {
    _id: "fallback-developer",
    name: "Developer",
    order: 3,
    layout: "grid",
    members: [
      {
        name: "Beeju Bk",
        role: "Developer",
        specialization: "MERN Stack Development",
        image: "/assets/reference/f0573386bdbdc6.jpg",
        featured: true,
      },
      {
        name: "Pujan Subedi",
        role: "Developer",
        specialization: "MERN Stack Development",
        image: "/assets/reference/88eea549033e05.jpg",
      },
    ],
  },
  {
    _id: "fallback-design",
    name: "Design & Creative",
    order: 4,
    layout: "grid",
    members: [
      {
        name: "Chadani Singh",
        role: "Designer | SEO Person",
        specialization: "Designing",
        image: "/assets/reference/55aef3c7f253ad.jpg",
      },
      {
        name: "Rakshit",
        role: "Designer | Social Media Handler | Marketing Operator",
        specialization: "",
        image: "/assets/reference/e1833b39633f36.jpg",
      },
      {
        name: "Danu Chhetri",
        role: "Designer , Content Creator",
        specialization: "UI/UX",
        image: "/assets/reference/f2d6ae11f2dca9.jpg",
      },
      {
        name: "Ayush Rana Magar",
        role: "Social Media Handler | Content Creator | Editor",
        specialization: "Editing",
        image: "/assets/reference/dc492d7d2a446e.jpg",
      },
    ],
  },
  {
    _id: "fallback-seo",
    name: "SEO & Marketing",
    order: 5,
    layout: "grid",
    members: [
      {
        name: "Samana Pariyar",
        role: "SEO Person",
        specialization: "SEO Optimization",
        image: "/assets/reference/c38adc2eb69d04.jpg",
      },
      {
        name: "Yosoda Magar",
        role: "SEO Person",
        specialization: "SEO Optimization",
        image: "/assets/reference/c6cf04529a7ff1.jpg",
      },
    ],
  },
];

export async function fetchTeamGroups(
  apiBase: string,
  fetchFn: typeof fetch = fetch,
): Promise<TeamFetchState> {
  try {
    const response = await fetchFn(apiBase + "/wd-team", { credentials: "omit" });
    if (!response.ok) return { status: "error", groups: null };
    const payload = (await response.json()) as { groups?: unknown };
    if (!payload || !Array.isArray(payload.groups)) return { status: "error", groups: null };
    return { status: "loaded", groups: payload.groups as TeamGroupData[] };
  } catch {
    return { status: "error", groups: null };
  }
}

export function resolveTeamViewState(state: TeamFetchState): TeamViewState {
  if (state.status === "loading") {
    return { loading: true, fromAdmin: false, empty: false, groups: [] };
  }
  if (state.status === "error") {
    return { loading: false, fromAdmin: false, empty: false, groups: ORIGINAL_GROUPS };
  }
  return {
    loading: false,
    fromAdmin: true,
    empty: state.groups.length === 0,
    groups: state.groups,
  };
}

export function selectHomeTeamMembers(
  groups: TeamGroupData[],
  limit?: number,
): Member[] {
  const all = groups.flatMap((g) => g.members);
  if (limit === 4) {
    const picked: Member[] = [];
    const addFirstMatching = (re: RegExp, maxCount: number) => {
      let added = 0;
      for (const m of all) {
        if (added >= maxCount) break;
        if (picked.includes(m)) continue;
        if (re.test(m.role || "")) {
          picked.push(m);
          added++;
        }
      }
    };
    addFirstMatching(/\bceo\b|chief\s+executive/i, 1);
    addFirstMatching(/\bcoo\b|chief\s+operating/i, 1);
    addFirstMatching(/\b(?:senior|sr\.?)\b.*\bdev(?:eloper)?\b/i, 2);

    const remaining = [
      ...all.filter((m) => m.featured && !picked.includes(m)),
      ...all.filter((m) => !m.featured && !picked.includes(m)),
    ];
    for (const m of remaining) {
      if (picked.length >= limit) break;
      picked.push(m);
    }
    return picked.slice(0, limit);
  }

  const featured = all.filter((m) => m.featured);
  const source = featured.length > 0 ? featured : all;
  return typeof limit === "number" ? source.slice(0, limit) : source;
}

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getMemberParam(member: Member): string {
  const base = slugifyName(member.name) || "member";
  if (member._id) return `${base}-${member._id.slice(-6)}`;
  return base;
}

export interface MatchedMember {
  member: Member;
  group: TeamGroupData;
  flatIndex: number;
}

export function findMemberByParam(
  groups: TeamGroupData[],
  param: string | null | undefined,
): MatchedMember | null {
  const raw = param?.trim();
  if (!raw) return null;
  const lower = raw.toLowerCase();
  const flat: MatchedMember[] = [];
  for (const group of groups) {
    for (const member of group.members) {
      flat.push({ member, group, flatIndex: flat.length });
    }
  }
  return (
    flat.find((entry) => entry.member._id && entry.member._id === raw) ||
    flat.find((entry) => getMemberParam(entry.member).toLowerCase() === lower) ||
    flat.find((entry) => slugifyName(entry.member.name) === lower) ||
    null
  );
}
