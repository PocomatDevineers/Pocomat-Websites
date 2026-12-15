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
export default function Full_abroadstudy_news() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="bg-slate-50 min-h-screen font-sans antialiased">
          <div className="bg-gradient-to-br from-green-900 via-green-850 to-emerald-950 text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="max-w-5xl mx-auto text-center relative z-10">
              <span className="bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-emerald-500/30">
                {"Consultancy Registry Logs"}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-4 mb-6">
                {"News & "}
                <span className="text-amber-400">{"Notices"}</span>
              </h1>
              <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
                {
                  "Stay updated with our ongoing global intake timelines, structural visa regulations, regional language test updates, and student success profiles."
                }
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <Button className="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 border bg-green-600 text-white border-green-600 shadow-md">
                  {"All"}
                </Button>
                <Button className="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 border bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100">
                  {"General"}
                </Button>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border text-[11px] font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border-amber-200/60">
                      <div className="w-5 h-5 rounded bg-white flex items-center justify-center border border-inherit shadow-sm">
                        <ReferenceIcon name="75cedbc97e84a5" />
                      </div>
                      <span>{"General"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-bold">
                      <ReferenceIcon name="000a9c64d048ec" />
                      <span>{"June 24, 2026"}</span>
                    </div>
                  </div>
                  <div className="w-full h-56 rounded-xl mb-4 overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                    <img
                      alt="News & Notice news image"
                      className="w-full h-full object-contain"
                      src="/assets/reference/a6f5c079a9d380.jpg"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 tracking-tight leading-snug group-hover:text-green-600 transition-colors mb-2.5 line-clamp-2">
                    {"News & Notice"}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 font-normal leading-relaxed mb-6 line-clamp-3">
                    {"dont drink it too much its hamper"}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {"Official Log"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-600 uppercase tracking-wider">
                    <span>{"Read Notice"}</span>
                    <ReferenceIcon name="62593b19aa5314" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
