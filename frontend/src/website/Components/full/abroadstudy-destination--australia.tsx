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
export default function Full_abroadstudy_destination__australia() {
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
                    <span className="text-green-600">{"Australia."}</span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                    {
                      "Explore elite Group of Eight (Go8) networks and top tier CRICOS-registered universities. With "
                    }
                    <strong>{"Pocomat Education Network"}</strong>
                    {
                      ", benefit from premier global research frameworks, flexible post-study job rights, and clear career pathways."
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
                        {"48 Hrs"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Fortnightly Work"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"2-3 Years"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Stay-Back Visa"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"Top Rank"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"CRICOS Degrees"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full aspect-[4/5] md:aspect-square">
                    <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Australian Urban Landmark"
                        src="/assets/reference/622f66621ae21d.jpg"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 w-3/5 h-1/2 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Student Life in Australia"
                        src="/assets/reference/26455fd2a6f00b.jpg"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-green-700 uppercase">
                        {"Aussie Campus Life"}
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
                    "Australia sits firmly at the forefront of international education, coupling cutting-edge infrastructure with highly sought-after lifestyle benefits. Through the rigorous"
                  }
                  <span className="text-green-600 font-semibold">
                    {" AQF (Australian Qualifications Framework)"}
                  </span>
                  {", all course profiles are globally accredited. At "}
                  <strong>{"Pocomat Education Network"}</strong>
                  {
                    ", we map out these criteria to ensure your profile paths straight into local and multinational corporate landscapes."
                  }
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"World-Class AQF Mapping"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Access world-renowned higher education institutions offering accredited degrees tracked securely under the national framework."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Streamlined SSVF Visa Route"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "File under the Simplified Student Visa Framework using direct digital tracking tools to fast-track consular evaluation cycles."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Earn While You Learn"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Balance your academic schedule while gaining industrial footprints with flexible 48-hour fortnightly student work allowances."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Post-Study Professional Entry"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Utilize Temporary Graduate Visas designed to smoothly bridge the gap between academic graduation and high-skill migration slots."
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
                          "Valid Passport & Clear Genuine Student (GS) Statement"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "IELTS (6.0+ Overall) or Equivalent PTE Academic Scores"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Academic Transcripts & Certificates (Minimum GPA 2.5+)"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Official Confirmation of Enrolment (CoE) from University"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Overseas Student Health Cover (OSHC) for Visa Duration"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Verifiable Financial Capacity Proof for Living & Tuition"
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
                      className="w-12 h-8 object-cover rounded-md mb-6 shadow-sm"
                      alt="Australia Flag"
                      src="/assets/reference/26455fd2a6f00b.jpg"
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
                            {"February / July (Some Mid-Intakes Available)"}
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
                            {"4 - 8 Weeks Average"}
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
                            {"Student Visa (Subclass 500)"}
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
                        "Connect with our dedicated advisors at Pocomat Education Network to map out your application route smoothly."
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
                    "Australian curriculum structures directly match modern professional demands, leading the chart across multiple high-demand industries."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="8be366e6f3a51e" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Information Technology"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Cyber Security, Artificial Intelligence & Cloud Engineering"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="b41283f086bbf1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Business & Analytics"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "FinTech Management, Global Logistics & Master of Business (MBA)"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="04f3ef32d456da" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Engineering & Resources"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {"Civil Systems, Renewable Energy & Mining Technology"}
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="7a31bca1bc1173" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Nursing & Healthcare"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Public Health Administration, Lab Medicine & Clinical Nursing"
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
                    "We carefully guide you through each milestone to ensure your enrollment and visa applications are verified flawlessly."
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
                      {"Course Screening & University Offer Letter"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Assess matching courses based on your academic profile and select the ideal institution to claim a formal Letter of Offer."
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
                      {"Financial Verification & GS Checks"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Organize clear funding evidence along with custom answers meeting the comprehensive Genuine Student framework rules."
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
                      {"Tuition Deposit Payment & CoE Issuance"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Process your initial semester deposit fee safely to get your electronic Confirmation of Enrolment (CoE) directly from Australia."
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
                      {"Subclass 500 Visa Lodgement & Health Check"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Submit your final visa file to immigration via ImmiAccount, arrange required OSHC coverage, and wrap up your medical biometric slots."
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
                      "An overview of baseline pricing metrics across higher education tracks. Actual living costs may vary depending on your city location."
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
                              {"Average Annual Cost (AUD / Year)"}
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
                    "Get instant, reliable answers to the most common queries surrounding Australian academic pathways."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <Disclosure
                  id="92dce99d401e87"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"What is the new Genuine Student (GS) requirement?"}
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"What is the new Genuine Student (GS) requirement?"}
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "The Genuine Student (GS) requirement replaced the older GTE system. It requires international applicants to provide targeted evidence and clear answers detailing their specific course choices, background alignment, and strategic career values back home."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="deb15c6d746aab"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What are the working hour limitations for students in Australia?"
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
                            "What are the working hour limitations for students in Australia?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "International student visa holders can work up to 48 hours per fortnight during formal academic term semesters, and completely unrestricted full-time hours during official course holiday breaks."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="3c9f163f5dccb9"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "How does the post-study subclass 485 residence visa work?"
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
                            "How does the post-study subclass 485 residence visa work?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Upon completing an eligible CRICOS-registered degree, graduates can obtain a Subclass 485 Temporary Graduate Visa. This gives you 2 years of unrestricted work rights for Bachelor's or Master's by Coursework degrees, and up to 3 years for Master's by Research or PhDs."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="10fc3466402d2f"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Can I extend my post-study work visa by living in regional areas?"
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
                            "Can I extend my post-study work visa by living in regional areas?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Yes! If you graduate from, and live within, a designated regional area (Category 2 or Category 3 locations), you can apply for a Second Post-Higher Education Work stream visa for an additional 1 to 2 years of stay."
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
                <span className="text-green-600">{"Australia?"}</span>
              </h2>
              <p className="text-slate-600 max-w-lg mx-auto mb-8 text-sm md:text-base">
                {
                  "Don't get stuck navigating the new GS guidelines or complex financial declarations alone. Let the experts at "
                }
                <strong>{"Pocomat Education Network Pvt. Ltd."}</strong>
                {" optimize your path."}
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
