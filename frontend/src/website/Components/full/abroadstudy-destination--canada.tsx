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
export default function Full_abroadstudy_destination__canada() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="min-h-screen bg-white font-sans text-slate-900">
          <div className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-slate-50">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-20 z-0"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-green-700 text-xs font-bold uppercase tracking-wider mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
                    </span>
                    {"Pocomat Academy Global Hub"}
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-sans font-bold leading-[1.1] text-slate-900 mb-6">
                    {"Build your future in "}
                    <br />
                    <span className="text-green-600">{"Canada."}</span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                    {
                      "Unlock world-renowned research academies, diverse multicultural campuses, and structured post-study migration pathways. With "
                    }
                    <strong>{"Pocomat Education Network"}</strong>
                    {
                      ", navigate your admissions under the latest regulatory compliance accurately."
                    }
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg shadow-lg shadow-green-200 transition-all flex items-center gap-2 group"
                      to="/abroadstudy-enroll"
                    >
                      {"Start Your Application"}
                      <ReferenceIcon name="7490078bc6d115" />
                    </Link>
                    <Button
                      className="flex items-center gap-2 bg-white border border-slate-200 hover:border-green-600 text-slate-700 font-bold px-8 py-4 rounded-lg transition-all shadow-sm"
                      onClick={() => openModal("Book Consultation")}
                    >
                      <ReferenceIcon name="b4a503cb734684" />
                      {" Free Consultation"}
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-slate-200">
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"Up to 3Y"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"PGWP Work Rights"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"Secure"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"GIC Escrow System"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"24 Hrs"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Part-Time Limit"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full aspect-[4/5] md:aspect-square">
                    <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Canadian Modern Campus"
                        src="/assets/reference/7dffd421ec231e.jpg"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 w-3/5 h-1/2 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Student Lifestyle in Canada"
                        src="/assets/reference/24c92f0b5b9d4b.jpg"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-green-700 uppercase">
                        {"Campus Life"}
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-green-100 rounded-full -z-10"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-8">
                <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center text-white text-lg">
                    <ReferenceIcon name="d4220d93c0e90d" />
                  </span>
                  {"Destination Overview"}
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-12">
                  {
                    "Canada is widely celebrated for its robust publicly-funded university ecosystem, highly competitive co-op placement models, and straightforward career infrastructure. With specialized post-study pathways, international graduates can seamlessly step into growing professional hubs across Toronto, Vancouver, and Montreal. At "
                  }
                  <strong>{"Pocomat Education Network"}</strong>
                  {
                    ", we handle your institutional applications, DLI validation checks, and compliance tracking under the modern attestation rules."
                  }
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Designated Learning Institutions"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Gain placement exclusively within government-vetted DLIs certified to maintain top-tier educational standards."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Integrated Co-op Placements"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Gain highly valuable professional experience directly within your major via academic work terms built right into your syllabus."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Strategic PGWP Frameworks"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Maximize your post-study capabilities with wide open work permits for up to three years depending on your program level."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Comprehensive Spousal Benefits"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Access open work permit pathways for qualified spouses of students enrolled in master's and doctoral programs."
                      }
                    </p>
                  </div>
                </div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <ReferenceIcon name="acaf362d2fe1d1" />
                  </div>
                  <h3 className="text-2xl font-bold mb-8">
                    {"Requirements Checklist"}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Valid Passport & Approved DLI Letter of Acceptance (LOA)"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Official Provincial Attestation Letter (PAL) if applicable"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "IELTS Academic (6.5+ Overall) or Equivalent PTE Academic Scores"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Verified Guaranteed Investment Certificate (GIC) Receipt"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Academic Records, Transcripts & Certificate Portfolios (Min GPA 2.75+)"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Comprehensive Statement of Purpose detailing Career Pathways"
                        }
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="sticky top-28 space-y-6">
                  <div className="p-8 rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <img
                      className="w-12 h-8 object-cover rounded-md mb-6 shadow-sm border border-slate-100"
                      alt="Canada Flag"
                      src="/assets/reference/24c92f0b5b9d4b.jpg"
                    />
                    <h3 className="text-xl font-bold mb-4">
                      {"Application Profile"}
                    </h3>
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <ReferenceIcon name="07b74aeb973d87" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {"Main Intakes"}
                          </p>
                          <p className="text-sm font-semibold text-slate-800">
                            {"September (Fall) / January (Winter)"}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <ReferenceIcon name="73a2fab731e529" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {"Processing Timeline"}
                          </p>
                          <p className="text-sm font-semibold text-slate-800">
                            {"4 - 12 Weeks Average"}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <ReferenceIcon name="22b4b20b3f1c4d" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {"Visa Category"}
                          </p>
                          <p className="text-sm font-semibold text-slate-800">
                            {"Study Permit (Student Route)"}
                          </p>
                        </div>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-8 bg-slate-900 text-white text-center py-4 rounded-xl font-bold text-sm hover:bg-green-600 transition-colors block shadow-md"
                      onClick={() => navigate("/abroadstudy-enroll")}
                    >
                      {"Apply Now"}
                    </Button>
                  </div>
                  <div className="p-8 rounded-3xl bg-green-600 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-green-500/30 rounded-full"></div>
                    <h4 className="text-lg font-bold mb-2">
                      {"Need Direct Help?"}
                    </h4>
                    <p className="text-sm text-blue-100 mb-6">
                      {
                        "Connect with our dedicated counselors at Pocomat Education Network to manage your PAL tracking smoothly."
                      }
                    </p>
                    <a
                      href="tel:+9779813921702"
                      className="flex items-center gap-2 font-bold hover:underline bg-white/10 p-3 rounded-xl justify-center transition-all"
                    >
                      <ReferenceIcon name="22da4f0b96047e" />
                      {" +977 981-3921702"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 py-20 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {"Top Programs For Career Success"}
                </h2>
                <p className="text-slate-600">
                  {
                    "Canadian educational options target regional labor market demands directly, providing competitive advantages globally."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="8be366e6f3a51e" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Software Engineering & IT"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {"Full-Stack Engineering, AI Systems & Data Analytics"}
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="b41283f086bbf1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Business & FinTech Analytics"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Project Management, Supply Chain Systems & Strategic Finance"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="04f3ef32d456da" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Healthcare & Bioscience"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Health Informatics, Nursing Administration & Biomedical Science"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="7a31bca1bc1173" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Advanced Engineering Tech"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Sustainable Energy Infrastructure, Mechatronics & Civil Tech"
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {"Your Roadmap With Pocomat Academy"}
                </h2>
                <p className="text-slate-600">
                  {
                    "We guide you accurately across immigration validation checkposts to unlock clean visa packaging."
                  }
                </p>
              </div>
              <div className="relative border-l border-slate-200 pl-8 ml-4 space-y-12">
                <div className="relative group">
                  <div className="absolute -left-[53px] top-0 w-10 h-10 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors text-slate-500 text-sm font-bold shadow-sm">
                    {"01"}
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-lg transition-all">
                    <h4 className="font-bold text-slate-900 text-lg mb-1 flex items-center gap-2">
                      {"DLI Screening & Letter of Acceptance (LOA)"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Match your previous qualifications with vetted DLIs to land your official institutional offer letters."
                      }
                    </p>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -left-[53px] top-0 w-10 h-10 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors text-slate-500 text-sm font-bold shadow-sm">
                    {"02"}
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-lg transition-all">
                    <h4 className="font-bold text-slate-900 text-lg mb-1 flex items-center gap-2">
                      {"Provincial Attestation Letter (PAL) Procurement"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Coordinate through regional registries to secure your regional international student cap allocation certification."
                      }
                    </p>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -left-[53px] top-0 w-10 h-10 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors text-slate-500 text-sm font-bold shadow-sm">
                    {"03"}
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-lg transition-all">
                    <h4 className="font-bold text-slate-900 text-lg mb-1 flex items-center gap-2">
                      {"Guaranteed Investment Certificate (GIC) Funding"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Establish your mandatory personal Canadian escrow account to comply fully with IRCC living fund rules."
                      }
                    </p>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -left-[53px] top-0 w-10 h-10 rounded-full bg-slate-100 border-4 border-white flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors text-slate-500 text-sm font-bold shadow-sm">
                    {"04"}
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-lg transition-all">
                    <h4 className="font-bold text-slate-900 text-lg mb-1 flex items-center gap-2">
                      {"Study Permit Lodgement & Biometrics"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "File your digital visa application profile, coordinate institutional matching verification, and process biometrics."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-900 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-4">
                  <span className="text-green-400 font-bold text-xs uppercase tracking-widest block mb-2">
                    {"Cost Breakdown"}
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight mb-4">
                    {"Financial "}
                    <br />
                    {"Expectations"}
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {
                      "An objective outline of average educational pricing structures in Canada. Real-world parameters fluctuate based on your target province and institution type."
                    }
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/40 backdrop-blur-sm">
                    <div className="min-w-[480px]">
                      <table className="w-full text-left text-sm text-slate-300">
                        <thead className="bg-slate-950 text-slate-400 text-xs uppercase font-bold tracking-wider border-b border-slate-800">
                          <tr>
                            <th className="px-6 py-4">
                              {"Institution Category"}
                            </th>
                            <th className="px-6 py-4">
                              {"Average Annual Cost (CAD / Year)"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Public State Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"$15,000 – $30,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Private Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"$30,000 – $45,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Estimated Annual Living Expenses"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"$12,000 – $25,000 / year (Location Dependent)"}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {"Frequently Asked Questions"}
                </h2>
                <p className="text-slate-600">
                  {
                    "Get immediate, reliable information on the critical frameworks governing Canadian student applications."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <Disclosure
                  id="42c35351ee9adb"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What is a Provincial Attestation Letter (PAL) and do I need one?"
                          }
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What is a Provincial Attestation Letter (PAL) and do I need one?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "A Provincial Attestation Letter (PAL) is a mandatory document issued by the provincial government verifying that your spot fits within the regional international student cap allocations. Most undergraduate and college-level applicants require a PAL alongside their DLI Letter of Acceptance to apply for a Study Permit."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="4f58343bd5ac9f"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "How does the Guaranteed Investment Certificate (GIC) system work?"
                          }
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "How does the Guaranteed Investment Certificate (GIC) system work?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "A GIC is a secure Canadian investment asset required to prove you have sufficient funds to cover your initial year's living expenses. This fund is held by an approved Canadian financial institution and is disbursed back to you in fixed installments over your first 12 months in the country."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="211507b93e5dc6"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Am I eligible for a Post-Graduation Work Permit (PGWP)?"
                          }
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Am I eligible for a Post-Graduation Work Permit (PGWP)?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Eligibility depends heavily on your program type and chosen Designated Learning Institution (DLI). Generally, full-time master's and graduate-level programs, as well as select public college diplomas, offer open work permit pathways ranging from 1 to 3 years."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="cfb107d1e15308"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What are the off-campus work hour limits during semesters?"
                          }
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What are the off-campus work hour limits during semesters?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "International students on a valid Study Permit are permitted to work up to 24 hours per week off-campus during regular academic semesters, and full-time during officially scheduled seasonal university breaks."
                        }
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
          <div className="bg-green-50 py-16 border-t border-green-100/50">
            <div className="max-w-5xl mx-auto px-6 text-center">
              <h2 className="text-3xl lg:text-4xl font-sans font-bold text-slate-900 mb-4">
                {"Ready to secure your seat in "}
                <span className="text-green-600">{"Canada?"}</span>
              </h2>
              <p className="text-slate-600 max-w-lg mx-auto mb-8 text-sm md:text-base">
                {
                  "Avoid document misalignments and complex provincial attestation rejections. Allow the experts at "
                }
                <strong>{"Pocomat Education Network Pvt. Ltd."}</strong>
                {" to coordinate your documentation cleanly."}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  className="font-arial bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-green-200 transition-all flex items-center gap-2 tracking-wide"
                  to="/abroadstudy-enroll"
                >
                  {"Start Online Enrollment"}
                  <ReferenceIcon name="99f2de050d8356" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
