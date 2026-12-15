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
export default function Full_computeracademy_about() {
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
          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider">
                  {"Who We Are"}
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
                  {"Building Your "}
                  <span className="text-green-600">
                    {"Digital Future"}
                  </span>{" "}
                  <br />
                  {"With Complete Confidence."}
                </h2>
                <p className="text-slate-600 leading-relaxed text-base font-medium">
                  {
                    "At Pocomat, we focus intensely on skill development, career growth, and lifelong learning. Our students are positioned at the center of everything we do, and their achievements reflect our absolute dedication."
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
                        "To deliver quality computer education that is practical, affordable, and accessible to everyone, empowering learners to apply technical knowledge effectively."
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
                        "To be recognized as a leading IT training institute in Pokhara and beyond, producing highly skilled individuals who contribute meaningfully to Nepal’s digital landscape."
                      }
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 relative">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 overflow-hidden rounded-2xl border border-slate-200 shadow-md h-52 bg-slate-100">
                    <img
                      alt="Pocomat Computer Lab Facility"
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                      src="/assets/reference/e64a9d35a0cb8f.jpg"
                    />
                  </div>
                  <div className="col-span-8 overflow-hidden rounded-2xl border border-slate-200 shadow-md h-40 bg-slate-100">
                    <img
                      alt="Pocomat Student Community Group"
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                      src="/assets/reference/b59443fc9588f3.jpg"
                    />
                  </div>
                  <div className="col-span-4 bg-white rounded-2xl border border-slate-200 shadow-md p-4 flex items-center justify-center h-40">
                    <img
                      alt="Pocomat Official Branding Identity Logo"
                      className="w-full h-full object-contain"
                      src="/assets/reference/ef7d7354fbc9a5.jpg"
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
                    "Pocomat provides a wide variety of specialized training programs, from basic fundamental computer literacy to highly complex advanced enterprise workflows."
                  }
                </p>
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="0a36d6c938ba67" />
                    </div>
                    <span>
                      {"Basic Computer Applications (MS Office, Internet)"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="aef3309440688e" />
                    </div>
                    <span>{"Programming & Databases (C, C++, Java, SQL)"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="71533ba3d97475" />
                    </div>
                    <span>
                      {"Web Design, Development & Graphic Multimedia"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="f8fd657ca1910a" />
                    </div>
                    <span>
                      {"Networking, Hardware & Custom Corporate Training"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 pt-8 lg:pt-0 lg:pl-8">
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Experienced Faculty"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Trainers are highly qualified with both academic expertise and deep industry experience."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Practical Approach"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Hands-on learning environments reinforced by real-world projects and active case studies."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Modern Facilities"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Equipped computer labs featuring updated hardware setups and software resources."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Student-Centered"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Flexible class schedules, personalized one-on-one attention, and continuous support."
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
                  <span>{"061 - 578995"}</span>
                </div>
              </div>
              <div className="text-slate-400">{"© 2026 Pocomat Computer"}</div>
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
