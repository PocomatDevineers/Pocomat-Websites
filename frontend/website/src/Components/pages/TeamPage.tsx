import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { ManagedCollection } from "../../content/ContentProvider";
import { ReferenceIcon } from "../Common/Icon";
import { Button } from "../Common/Button";
import { ReferenceForm, Input, Textarea, Select } from "../Forms/RequestForm";
import { SubmitButton } from "../Forms/RequestForm";
export default function TeamPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  return (
    <>
      <section className="relative py-20 md:py-28 bg-white overflow-hidden min-h-[60vh]">
        <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-green-50/60 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Ashim Shrestha portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/7e491f3f3c085a.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Ashim Shrestha"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Branch Chief"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"Leadership"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Manu portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/5987904a8001e7.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Manu"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {
                      "Designer | Office Work Manager | Content Creator | Marketing Operator"
                    }
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"UI/UX"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Manju Chhetri portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/6bd4bbc77d54f8.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Manju Chhetri"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Designer | Office Work Manager  "}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"UI/UX"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Beeju Bk portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/f0573386bdbdc6.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Beeju Bk"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Developer"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"MERN Stack Development"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Pujan Subedi portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/88eea549033e05.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Pujan Subedi"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Developer"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"MERN Stack Development"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Chadani Singh portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/55aef3c7f253ad.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Chadani Singh"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Designer | SEO Person"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"Designing"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Rakshit portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/e1833b39633f36.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Rakshit"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Designer | Social Media Handler | Marketing Operator"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Manisha Shrestha portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/e12ef3624b3130.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Manisha Shrestha"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {
                      "Designer | Social Media Handler | Office Work Manager | Content Creator"
                    }
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"UI/UX"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Samana Pariyar portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/c38adc2eb69d04.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Samana Pariyar"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"SEO Person"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"SEO Optimization"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Danu Chhetri portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/f2d6ae11f2dca9.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Danu Chhetri"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Designer , Content Creator"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"UI/UX"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Ayush Rana Magar portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/dc492d7d2a446e.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Ayush Rana Magar"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"Social Media Handler | Content Creator | Editor"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"Editing"}
                  </p>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                <div className="relative z-10 mx-auto">
                  <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                    <img
                      alt="Yosoda Magar portrait"
                      className="w-full h-full object-cover"
                      src="/assets/reference/c6cf04529a7ff1.jpg"
                    />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">
                  {"Yosoda Magar"}
                </h3>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    {"SEO Person"}
                  </p>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                  <p className="text-[11px] font-medium text-green-700">
                    {"SEO Optimization"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
