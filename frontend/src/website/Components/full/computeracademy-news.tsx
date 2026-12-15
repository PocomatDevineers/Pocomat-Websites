"use client";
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
import { FaqItem, FaqProvider } from "../Sections/FaqItem";
import { Disclosure, DisclosureProvider } from "../Sections/Disclosure";
import { useStudy } from "../Sections/StudyContext";
export default function Full_computeracademy_news() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <section
          className="relative py-24 md:py-32 bg-[#f8fafc] text-slate-800 overflow-hidden"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          <div className="absolute top-0 left-1/3 w-[1px] h-full bg-slate-200/40 hidden md:block"></div>
          <div className="absolute top-0 left-2/3 w-[1px] h-full bg-slate-200/40 hidden md:block"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-10 mb-16 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-widest mb-4">
                  {"Latest Updates"}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
                  {"News & "}
                  <span className="text-green-600">{"Notices"}</span>
                </h2>
              </div>
              <p className="text-base text-slate-500 max-w-sm font-normal leading-relaxed">
                {
                  "Stay updated with our ongoing technical workshops, institutional announcements, holiday logs, and career placement updates."
                }
              </p>
            </div>
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm max-w-md mx-auto">
              <ReferenceIcon name="7c8b443703e62b" />
              <p className="text-slate-500 font-medium">
                {"No news items yet."}
              </p>
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
