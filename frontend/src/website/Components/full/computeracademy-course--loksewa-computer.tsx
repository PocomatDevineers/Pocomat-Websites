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
export default function Full_computeracademy_course__loksewa_computer() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="min-h-screen bg-slate-50 font-sans">
          <div
            className="relative overflow-hidden py-24 text-white"
            style={{
              backgroundImage:
                'linear-gradient(to right bottom, rgba(21, 128, 61, 0.25), rgba(5, 46, 22, 0.55)), url("/assets/reference/1f3efe497831f4.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          >
            <div className="absolute top-0 left-0 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300/10 rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_40%)]"></div>
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-5 border border-green-300/30">
                <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
                {"Pocomat Computer Academy — Public Service Exam"}
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 max-w-4xl leading-tight">
                {"LokSewa Computer Course"}
              </h1>
              <p className="text-lg md:text-xl text-green-100 max-w-2xl font-medium mb-10 leading-relaxed">
                {
                  "Specially designed for students preparing for Loksewa examinations in Nepal. Covers essential practical operations and theoretical data required by the structural Loksewa syllabus."
                }
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider shadow-xl transition-all duration-300 hover:scale-105"
                  onClick={() => navigate("/computeracademy-enroll")}
                >
                  {"Enroll Now"}
                </Button>
                <a
                  href="tel:9856037306"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-sm border border-white/20 transition-all duration-300 hover:scale-105"
                >
                  <ReferenceIcon name="648f78722821fe" />
                  {"Call Us"}
                </a>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="h-72 lg:h-auto">
                  <img
                    alt="Overview"
                    className="w-full h-full object-cover"
                    src="/assets/reference/7064cf30141c58.jpg"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4 w-fit">
                    {"Program Overview"}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                    {"About This Program"}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    {
                      "Specially designed for students preparing for Loksewa examinations in Nepal. Covers essential practical operations and theoretical data required by the structural Loksewa syllabus."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 pb-4">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-3">
                {"Our Learning Environment"}
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                {"Campus & Study Experience"}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group relative">
                <img
                  alt="Practice"
                  className="w-full h-48 object-cover"
                  src="/assets/reference/e595d79b038c30.png"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-wider">
                    {"Practice"}
                  </span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group relative">
                <img
                  alt="Preparation"
                  className="w-full h-48 object-cover"
                  src="/assets/reference/3592bc790c9cce.jpg"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-wider">
                    {"Preparation"}
                  </span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group relative">
                <img
                  alt="Materials"
                  className="w-full h-48 object-cover"
                  src="/assets/reference/19bebc60452112.jpg"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-wider">
                    {"Materials"}
                  </span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1 group relative">
                <img
                  alt="Mock Test"
                  className="w-full h-48 object-cover"
                  src="/assets/reference/5c79cad64177e3.jpg"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-bold uppercase tracking-wider">
                    {"Mock Test"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/70 shadow-sm">
                <h2 className="text-lg font-bold text-slate-950 mb-5 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-1 h-5 bg-green-600 rounded-full inline-block"></span>
                  {"Key Learning Takeaways"}
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <ReferenceIcon name="62b0ee987062fe" />
                    <span>
                      {
                        "Refine rapid practical text formatting and speed requirements."
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <ReferenceIcon name="62b0ee987062fe" />
                    <span>
                      {
                        "Master essential network structures, security fundamentals, and terminal vocabulary."
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <ReferenceIcon name="62b0ee987062fe" />
                    <span>
                      {
                        "Build high confidence via direct exam condition simulation drills."
                      }
                    </span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/70 shadow-sm">
                <h2 className="text-lg font-bold text-slate-950 mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-1 h-5 bg-green-600 rounded-full inline-block"></span>
                  {"Course Content & Topics"}
                </h2>
                <div className="relative border-l border-slate-100 pl-6 ml-3 space-y-6">
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 bg-white border-2 border-green-600 w-3 h-3 rounded-full"></div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-green-600 mb-0.5">
                      {"Topic 1"}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {"Computer Fundamentals, Networking & Security Intro"}
                    </h3>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 bg-white border-2 border-green-600 w-3 h-3 rounded-full"></div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-green-600 mb-0.5">
                      {"Topic 2"}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {"MS Word (Introductory Exam Rules)"}
                    </h3>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 bg-white border-2 border-green-600 w-3 h-3 rounded-full"></div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-green-600 mb-0.5">
                      {"Topic 3"}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {"MS Excel & Database (Introductory Processing)"}
                    </h3>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 bg-white border-2 border-green-600 w-3 h-3 rounded-full"></div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-green-600 mb-0.5">
                      {"Topic 4"}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {"MS PowerPoint (Introductory Formatting)"}
                    </h3>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[29px] top-1 bg-white border-2 border-green-600 w-3 h-3 rounded-full"></div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-green-600 mb-0.5">
                      {"Topic 5"}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {"Loksewa Computer MCQ Practice & Weekly Simulated Exams"}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border-2 border-green-600 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-extrabold text-slate-800 mb-4 tracking-tight">
                  {"Course Summary"}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <ReferenceIcon name="29be2738f97b74" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Duration"}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {"2 Months"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <ReferenceIcon name="29be2738f97b74" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Structure"}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {"5 Core Modules"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <ReferenceIcon name="29be2738f97b74" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Certification"}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {"LokSewa Exam Preparation"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ReferenceIcon name="29be2738f97b74" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Course Fee"}
                      </p>
                      <p className="text-sm font-black text-green-600">
                        {"Contact For Pricing"}
                      </p>
                    </div>
                  </div>
                </div>
                <hr className="border-slate-100 my-6" />
                <div className="space-y-3">
                  <a
                    href="tel:9856037306"
                    className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold py-3 px-4 rounded-xl shadow-sm transition-all duration-200"
                  >
                    <ReferenceIcon name="b062d6a5cc46ab" />
                    {" Contact Desk"}
                  </a>
                  <Button
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl border border-slate-200/60 transition-all duration-200"
                    onClick={() => navigate("/computeracademy-contact")}
                  >
                    {"Inquire Online"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
