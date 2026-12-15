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
export default function NewsPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  return (
    <>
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
                "Stay updated with course launches, workshop schedules, institutional announcements, and special offers from Web Devineers."
              }
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border-amber-200/60">
                    <div className="w-5 h-5 rounded bg-white flex items-center justify-center border border-inherit shadow-sm">
                      <ReferenceIcon name="75cedbc97e84a5" />
                    </div>
                    <span>{"General"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                    <ReferenceIcon name="aee8492e39eb42" />
                    <span>{"July 23, 2026"}</span>
                  </div>
                </div>
                <div className="w-full h-56 rounded-2xl mb-4 overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                  <img
                    alt="News and Notice 2 news image"
                    className="w-full h-full object-contain"
                    src="/assets/reference/6f0599763e7add.png"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-950 tracking-tight leading-snug group-hover:text-green-600 transition-colors mb-3">
                  {"News and Notice 2"}
                </h3>
                <p className="text-sm text-slate-500 font-normal leading-relaxed mb-6">
                  {"This is the short Description"}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider group-hover:text-slate-950 transition-colors">
                  {"Official Notice"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-600 uppercase tracking-wider group/btn">
                  <span>{"Read More"}</span>
                  <ReferenceIcon name="62593b19aa5314" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
