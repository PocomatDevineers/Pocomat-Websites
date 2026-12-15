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
export default function Full_abroadstudy_preparation__pte() {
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
                'linear-gradient(to right bottom, rgba(20, 83, 45, 0.25), rgba(5, 46, 22, 0.55)), url("/assets/reference/b5dcbcda0377ab.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="max-w-5xl mx-auto text-center relative z-10">
              <span className="bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-emerald-500/30">
                {"Computer-Based Language Test"}
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-4 mb-6">
                {"Master the "}
                <span className="text-amber-400">{"PTE Academic"}</span>
              </h1>
              <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
                {
                  "The Pearson Test of English Academic is a fast, completely computer-administered test widely trusted by universities and immigration pathways worldwide."
                }
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="h-72 lg:h-auto">
                  <img
                    alt="PTE preparation program overview"
                    className="w-full h-full object-cover"
                    src="/assets/reference/321f7a77d4c974.jpg"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4 w-fit">
                    {"Program Overview"}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                    {"Ace the PTE Academic with Confidence"}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    {
                      "The Pearson Test of English (PTE) Academic is a computer-based exam trusted by thousands of universities and governments worldwide. At Pocomat, our PTE preparation program leverages AI-driven practice platforms, specialized strategies to beat the digital scoring system, and daily mock tests with instant feedback. Our instructors provide one-on-one vocal critiques and customized study plans to maximize your score. Prepare smarter, not harder — join Pocomat's PTE program today."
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
                  src="/assets/reference/49d25cac30b8da.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/321f7a77d4c974.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/12560547bcef70.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/b3e182c18277a5.jpg"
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
                      "The PTE Academic assesses your communicative ability entirely through integrated, real-world tasks scored by advanced global AI systems across two main application profiles:"
                    }
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-green-800 flex items-center gap-2 mb-1">
                        <ReferenceIcon name="89e04934d7e79a" />
                        {" Academic Admissions"}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {
                          "Perfect for securing placement in prominent top-tier international universities."
                        }
                      </p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <h4 className="font-bold text-green-800 flex items-center gap-2 mb-1">
                        <ReferenceIcon name="89e04934d7e79a" />
                        {" Global Migration"}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {
                          "Tailored directly for work authorization structures or permanent residency pathways."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white text-center shadow-lg shadow-amber-500/20">
                  <span className="text-sm font-semibold tracking-wider uppercase opacity-90">
                    {"Evaluation Standard"}
                  </span>
                  <div className="text-6xl font-black my-2">{"90"}</div>
                  <p className="font-bold text-lg mb-2">
                    {"Global Scale of English (GSE)"}
                  </p>
                </div>
              </div>
              <div className="pt-10">
                <h3 className="text-center font-bold text-slate-700 uppercase tracking-wider text-xs mb-6">
                  {"The Core Integrated testing Blocks"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-xl hover:border-green-200 transition-all group flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-3 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <ReferenceIcon name="04f70d32a425f2" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">
                      {"Speaking & Writing"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal flex-grow">
                      {
                        "Integrated voice tracking and rapid automated composition diagnostics."
                      }
                    </p>
                  </div>
                  <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-xl hover:border-green-200 transition-all group flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-3 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <ReferenceIcon name="390685b44a2cd4" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">
                      {"Reading"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal flex-grow">
                      {
                        "Evaluates fill-in-the-blanks, re-order paragraphs, and multiple-choice dynamics."
                      }
                    </p>
                  </div>
                  <div className="border border-slate-100 bg-slate-50/50 p-5 rounded-xl hover:border-green-200 transition-all group flex flex-col">
                    <div className="w-10 h-10 rounded-lg bg-green-50 text-green-700 flex items-center justify-center mb-3 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <ReferenceIcon name="0388e97c090f7b" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-1">
                      {"Listening"}
                    </h4>
                    <p className="text-xs text-slate-500 leading-normal flex-grow">
                      {
                        "Audio comprehension involving dictation, highlights, and summary items."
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
                  {"Why Prepare For PTE At Pocomat?"}
                </h2>
                <div className="h-1 w-16 bg-amber-500 mx-auto mt-3 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="ee4b5a78547621" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"AI-Driven Practice Platform"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Our state-of-the-art computer labs mimic the real PTE Pearson environment, using matching machine-learning algorithms to grade your answers instantly."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700 shrink-0">
                    <ReferenceIcon name="ee4ea299473efe" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1.5">
                      {"PTE Specialized Strategies"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Learn high-scoring templates, time management shortcuts, and specific audio-oral techniques from expert instructors to outsmart the digital scoring system."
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
                      {"Daily Mock Tests & Scoring"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "We provide full-length simulated mock tests every week alongside targeted sectional drills to get you comfortable with the rapid layout changes."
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
                      {"Comprehensive Digital Bank"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Gain total access to high-frequency repeat questions, vocabulary repositories, standard essay templates, and updated practice software materials."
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
                      {"One-on-One Vocal Critiques"}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {
                        "Our trainers review your individual microphone positioning, pronunciation, and oral fluency scores to provide strategic corrections."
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
                  {"Ready to master the computer-based score metric?"}
                </h4>
                <p className="text-green-100 text-sm max-w-xl">
                  {
                    "Get comprehensive access to our training diagnostics and elite testing environments."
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
