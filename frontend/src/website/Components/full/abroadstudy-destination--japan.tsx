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
export default function Full_abroadstudy_destination__japan() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="min-h-screen bg-white font-sans text-slate-900">
          <div className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-slate-50">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-red-50/40 -skew-x-12 translate-x-20 z-0"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-green-700 text-xs font-bold uppercase tracking-wider mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
                    </span>
                    {"Pocomat Academy Global Hub"}
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-sans font-bold leading-[1.1] text-slate-900 mb-6">
                    {"Build your future in "}
                    <br />
                    <span className="text-green-600">{"Japan."}</span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                    {
                      "Unlock world-class technical education, safe and highly organized urban spaces, and immense corporate placement paths across East Asia's tech capital. With "
                    }
                    <strong>{"Pocomat Education Network"}</strong>
                    {", navigate your COE mapping flawlessly."}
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
                        {"28 Hrs"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Weekly Work Limit"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"1-3 Mos"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"COE Processing"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"Ryugaku"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"College Visa Status"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full aspect-[4/5] md:aspect-square">
                    <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Japanese Modern Campus"
                        src="/assets/reference/2dad17ed214b0a.jpg"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 w-3/5 h-1/2 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Student Life in Japan"
                        src="/assets/reference/f848c789787076.jpg"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-green-700 uppercase">
                        {"Life in Tokyo"}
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
                    "Japan offers an incredibly cost-effective gateway to world-renowned research facilities, safe environments, and highly structured career infrastructure. Whether you are enrolling in foundational Japanese language academies or entering specialized engineering and corporate programs, the unique immigration framework shifts heavy lifting to your sponsoring institution. At "
                  }
                  <strong>{"Pocomat Education Network"}</strong>
                  {
                    ", we carefully build your multi-month financial paper trail and institutional documentation to safeguard your application from common visa pitfalls."
                  }
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"The Institutional COE System"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Your Japanese school acts as a proxy sponsor, submitting files directly to local regional bureaus to guarantee rapid visa processing on approval."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Legal On-Campus & Off-Campus Work"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Gain permission directly at your port of entry to work part-time, keeping living costs easily manageable throughout terms."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"70% National Health Subsidies"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Enroll directly into Japan's mandatory National Health Insurance (NHI) at dedicated student-discounted rates."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"High-Tech Industrial Alliances"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Access strong career pathways in automation, computing, engineering, and corporate finance across major commercial zones."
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
                          "Valid Passport & Approved Certificate of Eligibility (COE)"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "JLPT N5+, NAT-TEST, or Min 150 Hours Language Certification"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Academic Documents & Transcripts (12 Years Minimum Education)"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"Sponsor Bank Statements Showing At Least ¥2,000,000"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Sponsor Official Income and Verifiable Government Tax Records"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Well-Drafted Study Purpose Statement detailing Career Targets"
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
                      alt="Japan Flag"
                      src="/assets/reference/f848c789787076.jpg"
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
                            {"April (Spring) / October (Autumn)"}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <ReferenceIcon name="73a2fab731e529" />
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            {"Embassy Processing"}
                          </p>
                          <p className="text-sm font-semibold text-slate-800">
                            {"5 - 10 Business Days (Post-COE)"}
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
                            {"College Student (Ryugaku Visa)"}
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
                        "Connect with our dedicated counselors at Pocomat Education Network to manage your COE tracking smoothly."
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
                    "Japan's curricula balance foundational specialized logic with intensive professional pathways to match deep manufacturing and digital growth fields."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="8be366e6f3a51e" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Intensive Language Pathways"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "1 to 2-year accelerated tracks focused directly on passing JLPT milestones and transitioning to local employment."
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="b41283f086bbf1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Computer Science & AI"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Software Development, Advanced Robotics, Cyber Systems, and Network Management frameworks."
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="04f3ef32d456da" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Engineering & Automation"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Mechatronics, Automotive Architecture, Precision Systems, and Electronic Tech Engineering."
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="7a31bca1bc1173" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Global Business & Management"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "International Commerce Operations, Supply-Chain Frameworks, and Cross-Border Corporate Strategy."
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
                    "We structure your path accurately across immigration verification checkposts to unlock clean visa packaging."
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
                      {"Institutional Screening & Admission Offer"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Submit your academic credentials and basic language records to land an official admission or acceptance letter from your institution."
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
                      {"Financial Dossier Compilation"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Build clean, stable 3 to 6-month bank statements and official sponsor tax certificates to avoid 'sudden lump sum' flags."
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
                      {"Immigration COE Review Cycle"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Your institution acts as proxy, lodging your folder directly with Japanese Immigration to issue your physical COE."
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
                      {"Embassy Lodgement & Zairyu Card Setup"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Present the approved COE to your home country's Japanese Embassy to stamp your visa sticker, then receive your physical Residence Card at the airport on entry."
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
                      "An objective outline of average educational pricing structures in Japan. Real-world parameters fluctuate based on your location (such as Tokyo vs. regional hubs)."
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
                              {"Average Annual Cost (JPY / Year)"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Public State Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"¥500,000 – ¥1,200,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Private Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"¥1,200,000 – ¥2,500,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Estimated Annual Living Expenses"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {
                                "¥1,000,000 – ¥1,800,000 / year (Location Dependent)"
                              }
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
                    "Get immediate, clear information on the critical steps governing Japanese student visas."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <Disclosure
                  id="0d9a6d49a1a092"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What is a COE and how long does it take to process?"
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
                            "What is a COE and how long does it take to process?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "The Certificate of Eligibility (COE) is a mandatory document issued by the Japanese Immigration Services Agency confirming your visa eligibility. Your school applies for it on your behalf in Japan, and it typically takes 1 to 3 months to be approved."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="4270f6087e4116"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"Can I work part-time while studying in Japan?"}
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"Can I work part-time while studying in Japan?"}
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Yes. International students can obtain a 'Permission to Engage in Activity Other Than That Permitted' stamp at the airport upon arrival. This grants you the right to work up to 28 hours per week during school semesters and up to 40 hours per week during official school holidays."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="98593b00994da0"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Do I need to show a clear source of funds for my sponsor?"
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
                            "Do I need to show a clear source of funds for my sponsor?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Absolutely. Japanese immigration scrutinizes financial documents heavily. Your sponsor must show not only a bank balance of at least ¥2,000,000 but also verifiable tax returns and employment records to prove the funds were accumulated legally and are not temporarily borrowed."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="2cb286f9647ae5"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What are the language proficiency requirements for 2026?"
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
                            "What are the language proficiency requirements for 2026?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "For language schools, you generally need a basic qualification like JLPT N5, NAT-TEST, or proof of 150+ hours of Japanese study. English-medium university programs accept TOEFL or IELTS, while Japanese-medium university courses typically require JLPT N2 or N1."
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
                <span className="text-green-600">{"Japan?"}</span>
              </h2>
              <p className="text-slate-600 max-w-lg mx-auto mb-8 text-sm md:text-base">
                {
                  "Avoid document misalignments and complex financial audit rejections. Allow the experts at "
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
