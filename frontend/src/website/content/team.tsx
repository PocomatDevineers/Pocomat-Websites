"use client";
// Devineers team cards. The members come from the admin's Team list
// (/api/wd-team). While that list is empty, the original members below are shown.
import { useState } from "react";
import { useCollection } from "./ContentProvider";

export interface Member {
  name: string;
  role: string;
  specialization?: string;
  image?: string;
}

// The members built into the original design. The backend has the same list
// in Pocomat-Backend/content/team.json (used by "Copy current website team").
export const ORIGINAL_TEAM: Member[] = [
  {"name":"Ashim Shrestha","role":"Branch Chief","specialization":"Leadership","image":"/assets/reference/7e491f3f3c085a.jpg"},
  {"name":"Manu","role":"Designer | Office Work Manager | Content Creator | Marketing Operator","specialization":"UI/UX","image":"/assets/reference/5987904a8001e7.jpg"},
  {"name":"Manju Chhetri","role":"Designer | Office Work Manager  ","specialization":"UI/UX","image":"/assets/reference/6bd4bbc77d54f8.jpg"},
  {"name":"Beeju Bk","role":"Developer","specialization":"MERN Stack Development","image":"/assets/reference/f0573386bdbdc6.jpg"},
  {"name":"Pujan Subedi","role":"Developer","specialization":"MERN Stack Development","image":"/assets/reference/88eea549033e05.jpg"},
  {"name":"Chadani Singh","role":"Designer | SEO Person","specialization":"Designing","image":"/assets/reference/55aef3c7f253ad.jpg"},
  {"name":"Rakshit","role":"Designer | Social Media Handler | Marketing Operator","specialization":"","image":"/assets/reference/e1833b39633f36.jpg"},
  {"name":"Manisha Shrestha","role":"Designer | Social Media Handler | Office Work Manager | Content Creator","specialization":"UI/UX","image":"/assets/reference/e12ef3624b3130.jpg"},
  {"name":"Samana Pariyar","role":"SEO Person","specialization":"SEO Optimization","image":"/assets/reference/c38adc2eb69d04.jpg"},
  {"name":"Danu Chhetri","role":"Designer , Content Creator","specialization":"UI/UX","image":"/assets/reference/f2d6ae11f2dca9.jpg"},
  {"name":"Ayush Rana Magar","role":"Social Media Handler | Content Creator | Editor","specialization":"Editing","image":"/assets/reference/dc492d7d2a446e.jpg"},
  {"name":"Yosoda Magar","role":"SEO Person","specialization":"SEO Optimization","image":"/assets/reference/c6cf04529a7ff1.jpg"},
];

// Cloudinary photos are fetched as a 320x320 square cropped around the face,
// in a small modern format, so any photo looks right in the round frame.
export function teamPhoto(url: string) {
  return url.replace(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?!c_)/,
    "$1c_fill,g_face,w_320,h_320,f_auto,q_auto/",
  );
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

// Same markup as the original design, so page-editor changes still find their place.
export function TeamCard({ member }: { member: Member }) {
  // Remembers a photo that failed to load, to show initials instead.
  const [brokenUrl, setBrokenUrl] = useState("");
  return (
    <div className="group">
      <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
        <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
        <div className="relative z-10 mx-auto">
          <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
            {member.image && brokenUrl !== member.image ? (
              <img
                alt={member.name + " portrait"}
                className="w-full h-full object-cover"
                src={teamPhoto(member.image)}
                onError={() => setBrokenUrl(member.image!)}
              />
            ) : (
              <div
                role="img"
                aria-label={member.name + " portrait"}
                className="w-full h-full flex items-center justify-center bg-green-50 text-green-700 text-4xl font-extrabold"
              >
                {initials(member.name)}
              </div>
            )}
          </div>
        </div>
        <h3 className="text-base font-bold text-slate-900 mt-4">{member.name}</h3>
        <div className="flex items-center justify-center gap-1.5 mt-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
          <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
            {member.role}
          </p>
        </div>
        {member.specialization && (
          <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
            <p className="text-[11px] font-medium text-green-700">{member.specialization}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// The grid of cards. "limit" shows only the first members (the home page shows 3).
export function TeamGrid({ limit }: { limit?: number }) {
  const docs = useCollection("devineers", "team");
  const fromAdmin = !!docs?.length;
  const members: Member[] = fromAdmin
    ? docs!.map((d) => ({ name: d.name, role: d.role, specialization: d.specialization, image: d.image }))
    : ORIGINAL_TEAM;
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      // Cards from the admin list are edited in the Team tab, not the page editor.
      data-managed={fromAdmin ? "team" : undefined}
    >
      {members.slice(0, limit).map((m, i) => (
        <TeamCard key={i + m.name} member={m} />
      ))}
    </div>
  );
}
