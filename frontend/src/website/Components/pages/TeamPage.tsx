"use client";
import { TeamGrid } from "../../content/team";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "@/lib/router";
import { useEffect, useState } from "react";
import { ManagedCollection } from "../../content/ContentProvider";
import { ReferenceIcon } from "../Common/Icon";
import { Button } from "../Common/Button";
import { ReferenceForm, Input, Textarea, Select } from "../Forms/RequestForm";
import { SubmitButton } from "../Forms/RequestForm";
export default function TeamPage() {
  const [params] = useSearchParams();
  const viewingProfile = !!params.get("member");
  return (
    <>
      <section className="relative py-20 md:py-28 bg-white overflow-hidden min-h-[60vh]">
        <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-green-50/60 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          {!viewingProfile && (
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-4">
                {"Our People"}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
                {"Meet "}
                <span className="text-green-600">{"Our Team"}</span>
              </h2>
              <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">
                {
                  "A passionate group of developers, designers, and strategists dedicated to your success."
                }
              </p>
            </div>
          )}
          <TeamGrid hierarchical />
        </div>
      </section>
    </>
  );
}
