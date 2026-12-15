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
export default function Full_abroadstudy_preparation__gre() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="bg-slate-50 min-h-screen font-sans antialiased">
          <div
            className="text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
            style={{
              backgroundImage:
                'linear-gradient(to right bottom, rgba(20, 83, 45, 0.25), rgba(5, 46, 22, 0.55)), url("/assets/reference/c96d36fcd18e84.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="max-w-5xl mx-auto text-center relative z-10">
              <span className="bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-emerald-500/30">
                {"Graduate Record Examination"}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-4 mb-6">
                {"Master the "}
                <span className="text-amber-400">{"GRE"}</span>
                {" Examination"}
              </h1>
              <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
                {
                  "The Graduate Record Examination (GRE) is a standard benchmark requested worldwide for graduate-level, specialized business, or doctoral degrees abroad."
                }
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="h-72 lg:h-auto">
                  <img
                    alt="GRE preparation program overview"
                    className="w-full h-full object-cover"
                    src="/assets/reference/c96d36fcd18e84.jpg"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4 w-fit">
                    {"Program Overview"}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                    {"Unlock Graduate Admissions with GRE Success"}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    {
                      "The Graduate Record Examination (GRE) is a critical step for graduate-level and business school admissions worldwide. At Pocomat, our GRE preparation covers Analytical Writing, Verbal Reasoning, and Quantitative Reasoning with strategic practice materials and systematic math tracking. Our expert instructors provide personalized assessments, time management strategies, and free weekly mock tests to help you master the exam. Build your path to top-tier universities with Pocomat's comprehensive GRE training."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-3">
                {"Our Learning Environment"}
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                {"Campus & Study Environment"}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/ed352729752fb6.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/ed352729752fb6.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/c96d36fcd18e84.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/642c00eef88557.jpg"
                />
              </div>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 pb-16">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center border-b border-slate-100 pb-10">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4">
                    {"Exam Architecture"}
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {
                      "The evaluation evaluates your logical competence across three structural frameworks. Depending on your target university requirement, you will focus on these core tracking branches:"
                    }
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-green-800 flex items-center gap-2 mb-1">
                        <ReferenceIcon name="89e04934d7e79a" />
                        {" General Test"}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {
                          "Engineered for standard graduate school and business school application profiles globally."
                        }
                      </p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-green-800 flex items-center gap-2 mb-1">
                        <ReferenceIcon name="89e04934d7e79a" />
                        {" Subject Tests"}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {
                          "Configured for individuals validating specific deep knowledge domains like Physics or Chemistry."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white text-center shadow-lg shadow-amber-500/20">
                  <span className="text-sm font-semibold tracking-wider uppercase opacity-90">
                    {"Evaluation Standard"}
                  </span>
                  <div className="text-6xl font-black my-2">{"340"}</div>
                  <p className="font-bold text-lg mb-2">
                    {"Max Combined Metrics"}
                  </p>
                </div>
              </div>
              <div className="pt-10">
                <h3 className="text-center font-bold text-slate-700 uppercase tracking-wider text-xs mb-6">
                  {"The Three Core Analytical Tracks"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-xl hover:border-green-200 transition-all group flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-3 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <ReferenceIcon name="4fd30f2a934c30" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">
                      {"Analytical Writing"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal flex-grow">
                      {
                        "Critical thought patterns measured through structured essay prompts."
                      }
                    </p>
                  </div>
                  <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-xl hover:border-green-200 transition-all group flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-3 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <ReferenceIcon name="390685b44a2cd4" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">
                      {"Verbal Reasoning"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal flex-grow">
                      {
                        "Complex contextual vocabulary analysis and core comprehension metrics."
                      }
                    </p>
                  </div>
                  <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-xl hover:border-green-200 transition-all group flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-3 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <ReferenceIcon name="cabf42d41f658a" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">
                      {"Quantitative Reasoning"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal flex-grow">
                      {
                        "Data metrics interpretation, geometric analysis, and algebraic skills."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white border-t border-b border-slate-100 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
                  {"Why Prepare For GRE At Pocomat?"}
                </h2>
                <div className="h-1 w-16 bg-amber-500 mx-auto mt-3 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="ee4ea299473efe" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"Advanced Analytical Focus"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "The GRE goes beyond language basics to measure your critical analysis logic and problem-solving abilities across quantitative and verbal metrics."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="ee4b5a78547621" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"Strategic Practice Materials"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Pocomat provides systematic mathematics tracking breakdowns along with logical reasoning matrices to simplify complex syllabus requirements."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="c153dada15db8f" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"Flexible Timings & Free Mock Tests"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "We offer flexible class timings to suit your convenience. Additionally, we conduct free weekly mock tests that help you assess your progress and build genuine confidence."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="0e498761638022" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"Access to Online Study Materials"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Students receive access to a variety of online learning resources, including presentations, practice questions with answers, e-books, and helpful links."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="4049da1e3606ab" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"Personalized Assessment & Guidance"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Our instructors provide individual counseling and feedback to help you identify your strengths and areas for improvement with customized learning strategies."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <div className="bg-gradient-to-r from-green-800 to-emerald-900 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden text-left flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                  {"Ready to accelerate your graduate admission path?"}
                </h4>
                <p className="text-green-100 text-sm max-w-xl">
                  {
                    "Connect with our elite test instructors and configure your evaluation pacing metrics today."
                  }
                </p>
              </div>
              <Button
                className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl hover:bg-amber-300 transition-all shadow-md text-sm uppercase tracking-wider shrink-0"
                onClick={() => navigate("/abroadstudy-enroll")}
              >
                {"Book A Seat Now "}
                <ReferenceIcon name="7663353d77a907" />
              </Button>
            </div>
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
