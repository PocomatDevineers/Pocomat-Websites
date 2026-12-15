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
export default function Full_abroadstudy_language__korean() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="min-h-screen bg-slate-50 font-sans">
          <div
            className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 text-white"
            style={{
              backgroundImage:
                'linear-gradient(to right bottom, rgba(21, 128, 61, 0.25), rgba(5, 46, 22, 0.55)), url("/assets/reference/112c14fcf9d502.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          >
            <div className="absolute top-0 left-0 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300/10 rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_40%)]"></div>
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="inline-flex items-center gap-2 bg-green-500/20 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-5 border border-green-300/30">
                <span className="w-2.5 h-2.5 rounded-full bg-white"></span>
                {"Pocomat Language Center"}
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-5 max-w-4xl leading-tight">
                {"Korean Language & EPS Track"}
              </h1>
              <p className="text-lg md:text-xl text-green-100 max-w-2xl font-medium mb-10 leading-relaxed">
                {
                  "Capitalize on High-Yield Academic Schemes & Tech Career Frameworks"
                }
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white font-extrabold px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider shadow-xl transition-all duration-300 hover:scale-105"
                  onClick={() => navigate("/abroadstudy-enroll")}
                >
                  {"Book A Seat Now"}
                </Button>
                <a
                  href="https://wa.me/9779813921702"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-sm border border-white/20 transition-all duration-300 hover:scale-105"
                >
                  <ReferenceIcon name="81bd625ddad54a" />
                  {"Chat With Experts"}
                </a>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="h-72 lg:h-auto">
                  <img
                    alt="Korean language program overview"
                    className="w-full h-full object-cover"
                    src="/assets/reference/112c14fcf9d502.jpg"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4 w-fit">
                    {"Program Overview"}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                    {"Your Pathway to Korean Language & Culture"}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    {
                      "Our Korean Language & EPS Track program at Pocomat equips you with comprehensive language skills for academic, professional, and cultural success. From mastering Hangul to achieving TOPIK certification and EPS-KLT exam readiness, our curriculum is designed for your specific goals. Whether you're aiming for the Global Korean Scholarship (GKS), seeking employment through the EPS program, or planning to study at Korean universities, our structured training ensures you gain the linguistic confidence to thrive in Korea's dynamic environment."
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
                {"Campus & Study Experience"}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/112c14fcf9d502.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/c9ad3dd29c708e.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/c9ad3dd29c708e.jpg"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <img
                  alt=""
                  className="w-full h-48 object-cover"
                  src="/assets/reference/112c14fcf9d502.jpg"
                />
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5 mb-6">
                  <ReferenceIcon name="305d53ed32dcf5" />
                  {"Program Advantages"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-3">
                    <ReferenceIcon name="138b7b4beed78a" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {
                        "Ace official TOPIK setups or targeted governmental EPS-KLT tracking matrices."
                      }
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-3">
                    <ReferenceIcon name="138b7b4beed78a" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {
                        "Apply for full Global Korean Graduate Scholarships (GKS) paths with structured guidance."
                      }
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-3">
                    <ReferenceIcon name="138b7b4beed78a" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {
                        "Master the scientific Hangul script optimized for complete communication acceleration."
                      }
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-3">
                    <ReferenceIcon name="138b7b4beed78a" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {
                        "Unlock employment opportunities in manufacturing, construction, and tech sectors via the EPS program."
                      }
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-3">
                    <ReferenceIcon name="138b7b4beed78a" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {
                        "Gain specialized conversational fluency designed for working in professional corporate structures in Seoul."
                      }
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-3">
                    <ReferenceIcon name="138b7b4beed78a" />
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      {
                        "Immerse deep into advanced socio-cultural linguistics mandatory for smooth lifestyle migration."
                      }
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5 mb-2">
                  <ReferenceIcon name="57215b1e1ccdc8" />
                  {"Course Architecture"}
                </h2>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col sm:flex-row">
                    <div className="bg-green-600 text-white px-6 py-4 flex flex-col justify-center items-center font-black text-xl min-w-[90px]">
                      {"L1"}
                    </div>
                    <div className="p-5 flex-1">
                      <h4 className="text-base font-extrabold text-slate-800 mb-1">
                        {"Hangul & Beginner Essentials (TOPIK I - Level 1)"}
                      </h4>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">
                        {
                          "Master the phonetic alphabets, accurate pronunciation rules, basic greetings, and fundamental survival expressions."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col sm:flex-row">
                    <div className="bg-green-600 text-white px-6 py-4 flex flex-col justify-center items-center font-black text-xl min-w-[90px]">
                      {"L2"}
                    </div>
                    <div className="p-5 flex-1">
                      <h4 className="text-base font-extrabold text-slate-800 mb-1">
                        {"Basic Everyday Communicator (TOPIK I - Level 2)"}
                      </h4>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">
                        {
                          "Form complex regular sentences, hold conversations about familiar topics like shopping, weather, and daily schedules comfortably."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col sm:flex-row">
                    <div className="bg-green-600 text-white px-6 py-4 flex flex-col justify-center items-center font-black text-xl min-w-[90px]">
                      {"L3"}
                    </div>
                    <div className="p-5 flex-1">
                      <h4 className="text-base font-extrabold text-slate-800 mb-1">
                        {
                          "Intermediate Track & EPS Focus (TOPIK II - Level 3 / EPS-KLT)"
                        }
                      </h4>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">
                        {
                          "Utilize specialized vocabulary for public facilities and professional environments, optimizing speed execution for standard government assessment matrices."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border-2 border-green-600 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-extrabold text-slate-800 mb-4 tracking-tight">
                  {"Track Schedule Overview"}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <ReferenceIcon name="667aecacbfb599" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Standard Duration"}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {"10 Weeks per Phase"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <ReferenceIcon name="80052a688963ed" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Intensity Metrics"}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {"14 Hours / Week"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <ReferenceIcon name="b1de1b9da63c7d" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">
                        {"Targeted Int'l Exams"}
                      </p>
                      <p className="text-sm font-bold text-slate-700">
                        {"TOPIK I/II, EPS-KLT"}
                      </p>
                    </div>
                  </div>
                </div>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl mt-6 transition-all duration-300 hover:scale-[1.02]"
                  onClick={() => navigate("/abroadstudy-enroll")}
                >
                  {"Reserve Your Seat Spot"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
