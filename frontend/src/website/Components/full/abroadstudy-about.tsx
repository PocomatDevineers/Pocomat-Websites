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
export default function Full_abroadstudy_about() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <section className="relative py-20 md:py-28 bg-[#fafbfc] overflow-hidden border-t border-slate-100">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.35]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          ></div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider">
                  {"Who We Are"}
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
                  {"Navigating Your "}
                  <span className="text-green-600">
                    {"Global Education"}
                  </span>{" "}
                  <br />
                  {"With Complete Precision."}
                </h2>
                <p className="text-slate-600 leading-relaxed text-base font-medium">
                  {
                    "At Pocomat Education Network, we focus intensely on cross-border transition compliance, secure institutional alignment, and international career planning. Our global pathways position students at the center of specialized ecosystems, driving real progress in the international landscape."
                  }
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600 text-lg font-bold mb-4">
                      <ReferenceIcon name="c0eac867f7b15b" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {"Our Mission"}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "To deliver strategic, ethical, and transparent counseling solutions that simplify complex international admission, attestation, and study permit workflows for local scholars."
                      }
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 text-lg font-bold mb-4">
                      <ReferenceIcon name="3fb9a34ea30c5f" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {"Our Vision"}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "To be recognized as Nepal's most reliable and highly systematic education consultancy, building elite bridges to global research centers and certified universities."
                      }
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 relative">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 overflow-hidden rounded-2xl border border-slate-200 shadow-md h-52 bg-slate-100">
                    <img
                      alt="Pocomat Consultation Hub Facility"
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                      src="/assets/reference/e64a9d35a0cb8f.jpg"
                    />
                  </div>
                  <div className="col-span-8 overflow-hidden rounded-2xl border border-slate-200 shadow-md h-40 bg-slate-100">
                    <img
                      alt="Pocomat Abroad Counseling Student Group"
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                      src="/assets/reference/b59443fc9588f3.jpg"
                    />
                  </div>
                  <div className="col-span-4 bg-white rounded-2xl border border-slate-200 shadow-md p-4 flex items-center justify-center h-40">
                    <img
                      alt="Pocomat Education Network Branding Logo"
                      className="w-full h-full object-contain"
                      src="/assets/reference/e2633c79292ed4.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                  {"What We Offer"}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {
                    "Pocomat protects your academic path from institutional rejections and visa roadblocks using up-to-date regional immigration guidelines."
                  }
                </p>
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0 flex items-center justify-center">
                      <ReferenceIcon name="2b1207f59c03f3" />
                    </div>
                    <span>
                      {
                        "Global University Placement (Japan, Canada, UK, USA, Australia)"
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0 flex items-center justify-center">
                      <ReferenceIcon name="bdb35ee80f89a2" />
                    </div>
                    <span>
                      {
                        "Comprehensive Documentation & Visa Compliance Logistics"
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0 flex items-center justify-center">
                      <ReferenceIcon name="bf64b9a5873333" />
                    </div>
                    <span>
                      {
                        "Standardized Test Preparation (IELTS, PTE, Basic/Advanced Japanese)"
                      }
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0 flex items-center justify-center">
                      <ReferenceIcon name="aea17f9b0b204c" />
                    </div>
                    <span>
                      {
                        "Interview Simulation Tracks & Financial Paperwork Auditing"
                      }
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 pt-8 lg:pt-0 lg:pl-8">
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Certified Counselors"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Our advisors are heavily experienced in navigating modern visa policies, financial audits, and interview tracking frameworks."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"End-to-End Tracking"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "From your initial profile assessment and offer letters to visa lodgement matching and post-arrival assistance."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"High Success Rates"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Rigorous vetting of asset document pipelines ensures applications minimize risk factors and visa refusal blocks."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Student-First Strategy"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Personalized country mapping, flexible test prep schedules, and transparent guidance tailored to your academic profile."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-16 pt-8 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-semibold">
              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="flex items-center gap-1.5">
                  <ReferenceIcon name="7cd5483afa726e" />
                  <span>{"Tika Bhawan, Mahendrapool, Pokhara"}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ReferenceIcon name="39bb8488cc1879" />
                  <span>{"061 - 584695"}</span>
                </div>
              </div>
              <div className="text-slate-400">{"© 2026 POCOMAT"}</div>
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
