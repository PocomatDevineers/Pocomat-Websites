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
export default function CoursesPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  return (
    <>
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
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
              {"Trending Training "}
              <span className="text-green-600">{"Tracks"}</span>
            </h2>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-medium">
              {
                "Acquire industry-ready expertise with our top-tier, highly acclaimed training programs."
              }
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
              <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                <img
                  alt="Web Development course cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  src="/assets/reference/8903c8c0d43a6e.jpg"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                    {"Development"}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                  {"Web Development"}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                  {
                    "Build responsive websites and powerful web apps using React, Next.js, Node.js, and Tailwind CSS. Full-stack training from frontend to deployment."
                  }
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                  <ReferenceIcon name="511764e2b079fc" />
                  <span>{"2-6 Weeks"}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-0.5">
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="7ce206a5113d94" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {"4.9 "}
                    <span className="text-slate-400 font-normal">
                      {"(342)"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                  <ReferenceIcon name="7b46d8874073ba" />
                  <span>{"1,250 active students"}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-base font-black text-slate-900 tracking-tight">
                    {"Contact For Pricing"}
                  </span>
                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                    aria-label="View full details for Web Development"
                    onClick={() =>
                      navigate("/pocomatdevineers-course/web-development")
                    }
                  >
                    <span>{"View Details"}</span>
                    <ReferenceIcon name="74e863eceb33f7" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
              <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                <img
                  alt="UI/UX Design course cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  src="/assets/reference/6465775ee44b5a.jpg"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                    {"Design"}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                  {"UI/UX Design"}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                  {
                    "Master user research, wireframing, prototyping, and design systems. Create intuitive interfaces that drive engagement and delight users."
                  }
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                  <ReferenceIcon name="511764e2b079fc" />
                  <span>{"1-3 Weeks"}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-0.5">
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="7ce206a5113d94" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {"4.8 "}
                    <span className="text-slate-400 font-normal">
                      {"(256)"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                  <ReferenceIcon name="7b46d8874073ba" />
                  <span>{"980 active students"}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-base font-black text-slate-900 tracking-tight">
                    {"Contact For Pricing"}
                  </span>
                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                    aria-label="View full details for UI/UX Design"
                    onClick={() =>
                      navigate("/pocomatdevineers-course/ui-ux-design")
                    }
                  >
                    <span>{"View Details"}</span>
                    <ReferenceIcon name="74e863eceb33f7" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
              <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                <img
                  alt="Graphic Design course cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  src="/assets/reference/1e521eb3fafc2f.jpg"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                    {"Creative"}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                  {"Graphic Design"}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                  {
                    "Learn visual storytelling with Photoshop, Illustrator, and InDesign. Create logos, branding, print materials, and digital assets."
                  }
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                  <ReferenceIcon name="511764e2b079fc" />
                  <span>{"3-7 Days"}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-0.5">
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="7ce206a5113d94" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {"4.7 "}
                    <span className="text-slate-400 font-normal">
                      {"(198)"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                  <ReferenceIcon name="7b46d8874073ba" />
                  <span>{"760 active students"}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-base font-black text-slate-900 tracking-tight">
                    {"Contact For Pricing"}
                  </span>
                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                    aria-label="View full details for Graphic Design"
                    onClick={() =>
                      navigate("/pocomatdevineers-course/graphic-design")
                    }
                  >
                    <span>{"View Details"}</span>
                    <ReferenceIcon name="74e863eceb33f7" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
              <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                <img
                  alt="SEO Optimization course cover"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  src="/assets/reference/8caac4cdd8646c.jpg"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                    {"Marketing"}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                  {"SEO Optimization"}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                  {
                    "Data-driven SEO strategies: keyword research, on-page optimization, technical audits, and monthly performance reporting to boost rankings."
                  }
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                  <ReferenceIcon name="511764e2b079fc" />
                  <span>{"Ongoing"}</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-0.5">
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="c0efed21cf4ea5" />
                    <ReferenceIcon name="7ce206a5113d94" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600">
                    {"4.8 "}
                    <span className="text-slate-400 font-normal">
                      {"(167)"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                  <ReferenceIcon name="7b46d8874073ba" />
                  <span>{"540 active students"}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-base font-black text-slate-900 tracking-tight">
                    {"Contact For Pricing"}
                  </span>
                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                    aria-label="View full details for SEO Optimization"
                    onClick={() =>
                      navigate("/pocomatdevineers-course/seo-optimization")
                    }
                  >
                    <span>{"View Details"}</span>
                    <ReferenceIcon name="74e863eceb33f7" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
