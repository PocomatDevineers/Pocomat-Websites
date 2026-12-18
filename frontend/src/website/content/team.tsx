"use client";
// Devineers team cards, hierarchy directory & employee profile view.
// Members and groups come from GET /api/wd-team ({ groups: [...] }).
// ORIGINAL_GROUPS is used only if the request fails.
import { useEffect, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Crown,
  Globe,
  LayoutGrid,
  List,
  Mail,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { useNavigate, useSearchParams } from "@/lib/router";
import { API_BASE } from "../lib/apiClient/base";
import {
  ORIGINAL_GROUPS,
  fetchTeamGroups,
  findMemberByParam,
  getMemberParam,
  resolveTeamViewState,
  teamCardVariant,
  type MatchedMember,
  type Member,
  type TeamCardVariant,
  type TeamFetchState,
  type TeamGroupData,
} from "./teamState";

export { ORIGINAL_GROUPS, resolveTeamViewState, type Member, type TeamGroupData };

// Cloudinary photos are fetched as a square cropped around the face,
// in a small modern format, so any photo looks right in the frame.
export function teamPhoto(url: string, size = 320) {
  return url.replace(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?!c_)/,
    `$1c_fill,g_face,w_${size},h_${size},f_auto,q_auto/`,
  );
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

let cachedState: TeamFetchState = { status: "loading", groups: null };

function useTeamGroups() {
  const [state, setState] = useState<TeamFetchState>(() => cachedState);
  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetchTeamGroups(API_BASE).then((next) => {
        if (cancelled) return;
        cachedState = next;
        setState(next);
      });
    load();
    window.addEventListener("pocomat-content-updated", load);
    return () => {
      cancelled = true;
      window.removeEventListener("pocomat-content-updated", load);
    };
  }, []);
  return resolveTeamViewState(state);
}

/** Normalize an external or email link while rejecting unsafe URL schemes. */
function safeHref(raw?: string, isEmail = false): string | null {
  const value = raw?.trim();
  if (!value) return null;
  if (/^(javascript|data|vbscript):/i.test(value)) return null;
  if (isEmail) {
    return value.toLowerCase().startsWith("mailto:") ? value : `mailto:${value}`;
  }
  if (/^(https?:\/\/|\/(?!\/)|mailto:|tel:)/i.test(value)) return value;
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(value)) return `https://${value}`;
  return null;
}

interface SocialDef {
  key: keyof Pick<Member, "linkedin" | "instagram" | "github" | "website" | "email">;
  label: string;
  modifier: string;
  isEmail?: boolean;
  icon: ReactNode;
}

const SOCIAL_LINKS: SocialDef[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    modifier: "pc-team-link--linkedin",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
    modifier: "pc-team-link--instagram",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    key: "github",
    label: "GitHub",
    modifier: "pc-team-link--github",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2.16c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.15v3.19c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    ),
  },
  {
    key: "website",
    label: "Portfolio",
    modifier: "pc-team-link--website",
    icon: <Globe size={14} aria-hidden="true" />,
  },
  {
    key: "email",
    label: "Email",
    isEmail: true,
    modifier: "pc-team-link--email",
    icon: <Mail size={14} aria-hidden="true" />,
  },
];

function memberLinks(member: Member) {
  return SOCIAL_LINKS.map((def) => {
    const href = safeHref(member[def.key], def.isEmail);
    return href ? { ...def, href } : null;
  }).filter((item): item is SocialDef & { href: string } => item !== null);
}

function cardKeyHandler(onOpen?: () => void) {
  if (!onOpen) return undefined;
  return (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };
}

// Reusable team card with compact detailed and minimal variants.
export function TeamCard({
  member,
  variant,
  onOpenProfile,
}: {
  member: Member;
  variant: TeamCardVariant;
  onOpenProfile?: (member: Member) => void;
}) {
  const [brokenUrl, setBrokenUrl] = useState("");
  const skills = (member.skills || []).map((s) => s.trim()).filter(Boolean);
  const bio = member.bio?.trim() || "";
  const links = memberLinks(member);
  const open = onOpenProfile ? () => onOpenProfile(member) : undefined;
  const avatar = (
    <div
      className={
        variant === "detailed"
          ? "pc-team-avatar-ring h-16 w-16 overflow-hidden rounded-full bg-green-50 dark:bg-green-900/30"
          : "pc-team-avatar-ring pc-team-avatar-minimal overflow-hidden rounded-full bg-green-50 dark:bg-green-900/30"
      }
    >
      {member.image && brokenUrl !== member.image ? (
        <img
          alt={`${member.name} portrait`}
          className="h-full w-full object-cover"
          src={teamPhoto(member.image)}
          onError={() => setBrokenUrl(member.image!)}
        />
      ) : (
        <div
          role="img"
          aria-label={`${member.name} portrait`}
          className="flex h-full w-full items-center justify-center text-sm font-medium text-green-700 dark:text-green-300"
        >
          {initials(member.name)}
        </div>
      )}
    </div>
  );
  const socialLinks = links.map((link) => (
    <a
      key={link.key}
      href={link.href}
      aria-label={`${member.name} — ${link.label}`}
      title={link.label}
      {...(link.isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      className="pc-team-icon-button flex shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-150 dark:border-slate-700 dark:text-slate-400"
    >
      {link.icon}
    </a>
  ));
  const profileButton = open ? (
    <button
      type="button"
      onClick={open}
      className="pc-team-profile-control inline-flex items-center justify-center gap-1 text-xs font-medium text-green-700 transition-colors duration-150 dark:text-green-300"
    >
      View profile <ArrowRight size={13} aria-hidden="true" />
    </button>
  ) : null;

  const cardBase =
    "pc-team-card-new h-full flex flex-col rounded-xl border border-slate-200 bg-white p-4 text-center transition-all duration-150 dark:border-slate-700 dark:bg-slate-900";

  if (variant === "minimal") {
    return (
      <article className={cardBase}>
        <div className="flex justify-center">{avatar}</div>
        <h3 className="pc-team-card-name mt-3 font-medium leading-5 text-slate-900 dark:text-slate-100">
          {member.name}
        </h3>
        <div className="mt-1 flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
          <p className="pc-team-card-role font-medium uppercase tracking-wide text-green-700 dark:text-green-300">
            {member.role}
          </p>
        </div>
        {member.specialization && (
          <span className="pc-team-card-chip mx-auto mt-2 w-fit rounded-full border border-green-200 bg-green-50 px-2 py-1 font-normal text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300">
            {member.specialization}
          </span>
        )}
        <div className="mt-auto flex items-center justify-center gap-2 pt-4">
          {socialLinks}
          {open && (
            <button
              type="button"
              onClick={open}
              aria-label={`View ${member.name}'s profile`}
              title="View profile"
              className="pc-team-icon-button pc-team-profile-control flex shrink-0 items-center justify-center rounded-full border border-green-200 text-green-700 transition-colors duration-150 dark:border-green-800 dark:text-green-300"
            >
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className={cardBase}>
      <div className="pc-team-card-avatar-row relative flex items-start justify-center">
        {member.experience && (
          <span className="pc-team-card-chip absolute right-0 top-0 font-normal text-slate-400 dark:text-slate-500">
            {member.experience}
          </span>
        )}
        {avatar}
      </div>
      <h3 className="pc-team-card-name mt-3 font-medium leading-5 text-slate-900 dark:text-slate-100">
        {member.name}
      </h3>
      <div className="mt-1 flex items-center justify-center gap-2">
        <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
        <p className="pc-team-card-role font-medium uppercase tracking-wide text-green-700 dark:text-green-300">
          {member.role}
        </p>
      </div>
      {member.specialization && (
        <span className="pc-team-card-chip mx-auto mt-2 w-fit rounded-full border border-green-200 bg-green-50 px-2 py-1 font-normal text-green-700 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300">
          {member.specialization}
        </span>
      )}
      {bio && (
        <p className="pc-team-card-bio line-clamp-2 mt-3 text-left font-normal text-slate-500 dark:text-slate-400">
          {bio}
        </p>
      )}
      {skills.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="pc-team-card-chip rounded-full border border-slate-200 px-2 py-1 font-normal text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
          {skills.length > 3 && (
            <span className="pc-team-card-chip rounded-full border border-green-200 px-2 py-1 font-normal text-green-700 dark:border-green-800 dark:text-green-300">
              +{skills.length - 3}
            </span>
          )}
        </div>
      )}
      <div className="mt-auto pt-4">
        {links.length > 0 && (
          <div className="flex items-center justify-center gap-2">{socialLinks}</div>
        )}
        {profileButton && <div className="mt-3 flex justify-center">{profileButton}</div>}
      </div>
    </article>
  );
}

/** Horizontal spotlight card rendered for groups with `layout: "spotlight"`. */
function LeaderCard({
  member,
  groupName,
  onOpenProfile,
}: {
  member: Member;
  groupName: string;
  onOpenProfile?: (member: Member) => void;
}) {
  const [brokenUrl, setBrokenUrl] = useState("");
  const skills = (member.skills || []).map((s) => s.trim()).filter(Boolean);
  const links = memberLinks(member);
  const open = onOpenProfile ? () => onOpenProfile(member) : undefined;

  return (
    <article
      className={"pc-team-leader-card" + (open ? " pc-team-clickable" : "")}
      role={open ? "button" : undefined}
      tabIndex={open ? 0 : undefined}
      aria-label={open ? `View ${member.name}'s profile` : undefined}
      onClick={open}
      onKeyDown={cardKeyHandler(open)}
    >
      <div className="pc-team-leader-media">
        {member.image && brokenUrl !== member.image ? (
          <img
            alt={member.name + " portrait"}
            className="pc-team-leader-img"
            src={teamPhoto(member.image, 400)}
            onError={() => setBrokenUrl(member.image!)}
          />
        ) : (
          <div role="img" aria-label={member.name + " portrait"} className="pc-team-leader-fallback">
            {initials(member.name)}
          </div>
        )}
      </div>
      <div className="pc-team-leader-body">
        <div className="pc-team-leader-top">
          <span className="pc-team-leader-badge">
            <Crown size={11} aria-hidden="true" />
            {groupName}
          </span>
          {member.experience && (
            <span className="pc-team-leader-exp">
              <Briefcase size={11} aria-hidden="true" />
              {member.experience}
            </span>
          )}
        </div>
        <h3 className="pc-team-leader-name">{member.name}</h3>
        <p className="pc-team-leader-role">{member.role}</p>
        {member.specialization && <p className="pc-team-leader-spec">{member.specialization}</p>}
        {member.bio?.trim() && <p className="pc-team-leader-bio">{member.bio.trim()}</p>}
        {skills.length > 0 && (
          <div className="pc-team-leader-skills">
            {skills.slice(0, 5).map((skill) => (
              <span key={skill} className="pc-team-skill">
                {skill}
              </span>
            ))}
          </div>
        )}
        <div className="pc-team-leader-links">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              aria-label={`${member.name} — ${link.label}`}
              title={link.label}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
              {...(link.isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className={`pc-team-link ${link.modifier}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </a>
          ))}
          {open && (
            <span className="pc-team-profile-cue" style={{ marginTop: 0, marginLeft: "auto" }}>
              View profile <ArrowRight size={13} aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/** Compact directory row used in Index view. */
function IndexRow({
  member,
  onOpenProfile,
}: {
  member: Member;
  onOpenProfile?: (member: Member) => void;
}) {
  const [brokenUrl, setBrokenUrl] = useState("");
  const skills = (member.skills || []).map((s) => s.trim()).filter(Boolean);
  const links = memberLinks(member);
  const open = onOpenProfile ? () => onOpenProfile(member) : undefined;

  return (
    <div
      className={"pc-team-index-row" + (open ? " pc-team-clickable" : "")}
      role={open ? "button" : undefined}
      tabIndex={open ? 0 : undefined}
      aria-label={open ? `View ${member.name}'s profile` : undefined}
      onClick={open}
      onKeyDown={cardKeyHandler(open)}
    >
      <div className="pc-team-index-person">
        <div className="pc-team-index-avatar">
          {member.image && brokenUrl !== member.image ? (
            <img
              alt={member.name + " portrait"}
              src={teamPhoto(member.image)}
              onError={() => setBrokenUrl(member.image!)}
            />
          ) : (
            <span>{initials(member.name)}</span>
          )}
        </div>
        <div>
          <h4 className="pc-team-index-name">{member.name}</h4>
          <p className="pc-team-index-role">{member.role}</p>
        </div>
      </div>
      <div className="pc-team-index-meta">
        {member.specialization && (
          <span className="pc-team-skill-more">{member.specialization}</span>
        )}
        {member.experience && <span className="pc-team-skill">{member.experience}</span>}
        {skills.slice(0, 3).map((s) => (
          <span key={s} className="pc-team-skill">
            {s}
          </span>
        ))}
      </div>
      <div className="pc-team-index-links">
        {links.map((link) => (
          <a
            key={link.key}
            href={link.href}
            aria-label={`${member.name} — ${link.label}`}
            title={link.label}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            {...(link.isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className={`pc-team-link ${link.modifier}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </a>
        ))}
        {open && (
          <span className="pc-team-profile-cue" style={{ marginTop: 0, marginLeft: 4 }}>
            Profile <ArrowRight size={13} aria-hidden="true" />
          </span>
        )}
      </div>
    </div>
  );
}

/** Dedicated employee profile view rendered on /pocomatdevineers-team?member=... */
function TeamMemberProfile({
  match,
  allEntries,
  onBack,
  onSelectMember,
}: {
  match: MatchedMember;
  allEntries: { member: Member; group: TeamGroupData }[];
  onBack: () => void;
  onSelectMember: (member: Member) => void;
}) {
  const { member, group, flatIndex } = match;
  const [brokenUrl, setBrokenUrl] = useState("");
  const skills = (member.skills || []).map((s) => s.trim()).filter(Boolean);
  const links = memberLinks(member);
  const prev = flatIndex > 0 ? allEntries[flatIndex - 1].member : null;
  const next = flatIndex < allEntries.length - 1 ? allEntries[flatIndex + 1].member : null;
  const peers = group.members
    .filter((m) => (m._id && member._id ? m._id !== member._id : m.name !== member.name))
    .slice(0, 3);

  useEffect(() => {
    setBrokenUrl("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [member._id, member.name]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  return (
    <div className="pc-profile-shell">
      <div className="pc-profile-topbar">
        <button type="button" onClick={onBack} className="pc-profile-back">
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Full Team
        </button>
        <div className="pc-profile-pager">
          <button
            type="button"
            disabled={!prev}
            onClick={() => prev && onSelectMember(prev)}
            className="pc-profile-nav-btn"
            aria-label={prev ? `Previous: ${prev.name}` : "No previous member"}
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>{prev ? prev.name : "Previous"}</span>
          </button>
          <button
            type="button"
            disabled={!next}
            onClick={() => next && onSelectMember(next)}
            className="pc-profile-nav-btn"
            aria-label={next ? `Next: ${next.name}` : "No next member"}
          >
            <span>{next ? next.name : "Next"}</span>
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <article className="pc-profile-card">
        <div className="pc-profile-banner">
          <div aria-hidden="true" className="pc-team-banner-dots" />
        </div>
        <div className="pc-profile-header">
          <div className="pc-profile-avatar">
            {member.image && brokenUrl !== member.image ? (
              <img
                alt={member.name + " portrait"}
                src={teamPhoto(member.image, 480)}
                onError={() => setBrokenUrl(member.image!)}
              />
            ) : (
              <div
                role="img"
                aria-label={member.name + " portrait"}
                className="pc-profile-avatar-fallback"
              >
                {initials(member.name)}
              </div>
            )}
          </div>
          <div className="pc-profile-identity">
            <div className="pc-profile-badges">
              <span className="pc-team-leader-badge">
                {group.layout === "spotlight" ? (
                  <Crown size={11} aria-hidden="true" />
                ) : (
                  <Users size={11} aria-hidden="true" />
                )}
                {group.name}
              </span>
              {member.experience && (
                <span className="pc-team-leader-exp">
                  <Briefcase size={11} aria-hidden="true" />
                  {member.experience}
                </span>
              )}
              {member.featured && (
                <span className="pc-team-leader-exp">
                  <Sparkles size={11} aria-hidden="true" />
                  Featured
                </span>
              )}
            </div>
            <h1 className="pc-profile-name">{member.name}</h1>
            <p className="pc-profile-role">{member.role}</p>
            {member.specialization && <p className="pc-profile-spec">{member.specialization}</p>}
            {links.length > 0 && (
              <div className="pc-profile-links">
                {links.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    aria-label={`${member.name} — ${link.label}`}
                    {...(link.isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className={`pc-team-link ${link.modifier}`}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pc-profile-body">
          <div>
            <div className="pc-profile-section">
              <h2 className="pc-profile-heading">About</h2>
              <p className="pc-profile-bio">
                {member.bio?.trim()
                  ? member.bio.trim()
                  : `${member.name} works as ${member.role} in the ${group.name} team at Pocomat Web Devineers${
                      member.specialization ? `, focusing on ${member.specialization}` : ""
                    }.`}
              </p>
            </div>
            {skills.length > 0 && (
              <div className="pc-profile-section">
                <h2 className="pc-profile-heading">Skills & Expertise</h2>
                <div className="pc-profile-skills">
                  {skills.map((skill) => (
                    <span key={skill} className="pc-profile-skill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="pc-profile-meta-card" aria-label="Role details">
            <div className="pc-profile-meta-row">
              <span className="pc-profile-meta-label">Team Group</span>
              <span className="pc-profile-meta-val">{group.name}</span>
            </div>
            <div className="pc-profile-meta-row">
              <span className="pc-profile-meta-label">Role</span>
              <span className="pc-profile-meta-val">{member.role}</span>
            </div>
            {member.specialization && (
              <div className="pc-profile-meta-row">
                <span className="pc-profile-meta-label">Specialization</span>
                <span className="pc-profile-meta-val">{member.specialization}</span>
              </div>
            )}
            {member.experience && (
              <div className="pc-profile-meta-row">
                <span className="pc-profile-meta-label">Experience</span>
                <span className="pc-profile-meta-val">{member.experience}</span>
              </div>
            )}
            {member.email && (
              <div className="pc-profile-meta-row">
                <span className="pc-profile-meta-label">Email</span>
                <span className="pc-profile-meta-val">{member.email}</span>
              </div>
            )}
          </aside>
        </div>
      </article>

      {peers.length > 0 && (
        <section className="pc-profile-peers" aria-label={`More in ${group.name}`}>
          <h2 className="pc-profile-heading">More in {group.name}</h2>
          <div className="pc-profile-peers-grid">
            {peers.map((peer, i) => (
              <button
                key={peer._id || i + peer.name}
                type="button"
                onClick={() => onSelectMember(peer)}
                className="pc-profile-peer-card"
              >
                <div className="pc-team-index-avatar">
                  {peer.image ? (
                    <img alt={peer.name + " portrait"} src={teamPhoto(peer.image)} />
                  ) : (
                    <span>{initials(peer.name)}</span>
                  )}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="pc-team-index-name">{peer.name}</p>
                  <p className="pc-team-index-role">{peer.role}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// The team display. With `hierarchical` (used on /pocomatdevineers-team), renders
// whatever visible non-empty groups GET /api/wd-team returns using each group's `layout`.
// Clicking any member opens their profile in /pocomatdevineers-team?member=...
export function TeamGrid({
  limit,
  hierarchical = false,
}: {
  limit?: number;
  hierarchical?: boolean;
}) {
  const { loading, fromAdmin, empty, groups } = useTeamGroups();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedGroupId, setSelectedGroupId] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"gallery" | "index">("gallery");

  const memberParam = hierarchical ? searchParams.get("member") : null;
  const matchedProfile = useMemo(
    () => (memberParam ? findMemberByParam(groups, memberParam) : null),
    [groups, memberParam],
  );
  const allEntries = useMemo(
    () => groups.flatMap((group) => group.members.map((member) => ({ member, group }))),
    [groups],
  );

  const openProfile = (member: Member) => {
    const param = getMemberParam(member);
    if (hierarchical) {
      setSearchParams({ member: param });
    } else {
      navigate(`/pocomatdevineers-team?member=${encodeURIComponent(param)}`);
    }
  };

  const closeProfile = () => {
    setSearchParams({});
  };

  const homeMembers = useMemo(() => {
    const all = groups.flatMap((g) => g.members);
    const featured = all.filter((m) => m.featured);
    const source = featured.length > 0 ? featured : all;
    return typeof limit === "number" ? source.slice(0, limit) : source;
  }, [groups, limit]);

  if (loading) {
    return (
      <div className="pc-team-empty" role="status">
        Loading team…
      </div>
    );
  }

  if (empty) {
    return (
      <div className="pc-team-empty" data-managed="team">
        No team members published yet.
      </div>
    );
  }

  if (!hierarchical) {
    return (
      <div
        className="pc-team-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        // Cards from the admin list are edited in the Team tab, not the page editor.
        data-managed={fromAdmin ? "team" : undefined}
      >
        {homeMembers.map((m, i) => (
          <TeamCard
            key={m._id || i + m.name}
            member={m}
            variant={teamCardVariant(m.role)}
            onOpenProfile={openProfile}
          />
        ))}
      </div>
    );
  }

  if (memberParam && matchedProfile) {
    return (
      <div data-managed={fromAdmin ? "team" : undefined}>
        <TeamMemberProfile
          match={matchedProfile}
          allEntries={allEntries}
          onBack={closeProfile}
          onSelectMember={openProfile}
        />
      </div>
    );
  }

  if (memberParam && !matchedProfile) {
    return (
      <div className="pc-team-empty" data-managed={fromAdmin ? "team" : undefined}>
        Employee profile not found.{" "}
        <button type="button" onClick={closeProfile} className="pc-team-toggle">
          Back to Full Team
        </button>
      </div>
    );
  }

  const totalMembers = groups.reduce((n, g) => n + g.members.length, 0);
  const activeGroupId =
    selectedGroupId !== "all" && groups.some((g) => g._id === selectedGroupId)
      ? selectedGroupId
      : "all";

  const normalizedQuery = query.trim().toLowerCase();
  const visibleGroups = groups
    .filter((g) => activeGroupId === "all" || g._id === activeGroupId)
    .map((g) => ({
      ...g,
      members: normalizedQuery
        ? g.members.filter((m) =>
            [m.name, m.role, m.specialization, m.bio, m.experience, ...(m.skills || [])]
              .filter(Boolean)
              .join(" ")
              .toLowerCase()
              .includes(normalizedQuery),
          )
        : g.members,
    }))
    .filter((g) => g.members.length > 0);

  return (
    <div data-managed={fromAdmin ? "team" : undefined}>
      <div className="pc-team-controls">
        <div className="pc-team-tabs" role="tablist" aria-label="Filter team by group">
          <button
            type="button"
            role="tab"
            aria-selected={activeGroupId === "all"}
            onClick={() => setSelectedGroupId("all")}
            className={"pc-team-tab" + (activeGroupId === "all" ? " is-active" : "")}
          >
            <span>Everyone</span>
            <span className="pc-team-tab-count">{totalMembers}</span>
          </button>
          {groups.map((g) => (
            <button
              key={g._id}
              type="button"
              role="tab"
              aria-selected={activeGroupId === g._id}
              onClick={() => setSelectedGroupId(g._id)}
              className={"pc-team-tab" + (activeGroupId === g._id ? " is-active" : "")}
            >
              <span>{g.name}</span>
              <span className="pc-team-tab-count">{g.members.length}</span>
            </button>
          ))}
        </div>

        <div className="pc-team-actions">
          <label className="pc-team-search">
            <Search size={15} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, role, skill..."
              aria-label="Search team members"
            />
          </label>
          <div className="pc-team-view-toggle" role="group" aria-label="Team layout view">
            <button
              type="button"
              onClick={() => setView("gallery")}
              className={"pc-team-view-btn" + (view === "gallery" ? " is-active" : "")}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              Gallery
            </button>
            <button
              type="button"
              onClick={() => setView("index")}
              className={"pc-team-view-btn" + (view === "index" ? " is-active" : "")}
            >
              <List size={14} aria-hidden="true" />
              Index
            </button>
          </div>
        </div>
      </div>

      {visibleGroups.length === 0 ? (
        <div className="pc-team-empty">
          No team members match &ldquo;{query}&rdquo;.{" "}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedGroupId("all");
            }}
            className="pc-team-toggle"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="pc-team-sections">
          {visibleGroups.map((group) => (
            <section key={group._id} aria-labelledby={`group-${group._id}`}>
              <div className="pc-team-section-head">
                <div>
                  <h3 id={`group-${group._id}`} className="pc-team-section-title">
                    {group.name}
                  </h3>
                </div>
                <span className="pc-team-section-count">
                  {String(group.members.length).padStart(2, "0")}
                </span>
              </div>

              {view === "index" ? (
                <div className="pc-team-index-list">
                  {group.members.map((m, i) => (
                    <IndexRow
                      key={m._id || i + m.name}
                      member={m}
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              ) : group.layout === "spotlight" ? (
                <div
                  className={
                    "pc-team-leaders-grid" +
                    (group.members.length === 1 ? " pc-team-leaders-grid--single" : "")
                  }
                >
                  {group.members.map((m, i) => (
                    <LeaderCard
                      key={m._id || i + m.name}
                      member={m}
                      groupName={group.name}
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              ) : (
                <div className="pc-team-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((m, i) => (
                    <TeamCard
                      key={m._id || i + m.name}
                      member={m}
                      variant={teamCardVariant(m.role)}
                      onOpenProfile={openProfile}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
