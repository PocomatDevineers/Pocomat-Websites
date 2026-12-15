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
export default function Full_abroadstudy_destination__UK() {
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
                    <span className="text-green-600">{"the UK."}</span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                    {
                      "Step into historical world-class academic institutions, fast-tracked 1-year Master's programs, and thriving London corporate ecosystems. With "
                    }
                    <strong>{"Pocomat Education Network"}</strong>
                    {", secure your onboarding cleanly."}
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
                        {"2 Years"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Graduate Route"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"1 Year"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Master's Option"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"Tier 4"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Student Route"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full aspect-[4/5] md:aspect-square">
                    <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="UK University Campus"
                        src="/assets/reference/adea6eaebe6b89.jpg"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 w-3/5 h-1/2 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Student Life in the United Kingdom"
                        src="/assets/reference/9c131a9fd77e5e.jpg"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-green-700 uppercase">
                        {"UK Campus Life"}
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
                    "The United Kingdom houses global benchmarks for higher learning, famously pairing academic excellence with highly practical curricula. With intense, condensed structural pathways like 3-year Bachelor's and fast-track 1-year Master's options, students save valuable living expenses. At "
                  }
                  <strong>{"Pocomat Education Network"}</strong>
                  {
                    ", we handle your complete institutional screening and CAS workflows to guarantee a smooth transition into elite global tech or finance capitals."
                  }
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Condensed Master's Tracks"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Complete globally respected Master's degrees in just 12 months, saving a full year of living expenses and tuition fees."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Official 2-Year Post-Study Visa"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Live and build career foundations in top UK markets immediately following graduation through the national Graduate Route."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"NHS Medical Health Cover"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Gain comprehensive, student-subsidized medical coverage via the National Health Service during the duration of your studies."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Russell Group Networks"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Enroll in research-intensive, elite higher institutions with historical reputations and massive corporate hiring alliances."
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
                        {"Valid Passport & Approved Institutional CAS Document"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "IELTS (6.0+), PTE, or University-Approved Waiver Proof"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"Academic Documents & Certification (Min 2.50+ GPA)"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Verifiable Bank Statements Managed for the 28-Day Rule"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Tuberculosis (TB) Official Screening Medical Certificate"
                        }
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {
                          "Well-Structured Personal Statement outlining Career Intent"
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
                      alt="UK Flag"
                      src="/assets/reference/9c131a9fd77e5e.jpg"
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
                            {"September (Autumn) / January (January)"}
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
                            {"3 - 6 Weeks Average"}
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
                            {"Student Visa (Points-Based System)"}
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
                        "Connect with our dedicated counselors at Pocomat Education Network to manage your CAS tracking smoothly."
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
                    "UK programs focus closely on practical corporate integration, preparing you for highly competitive global employment markets."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="8be366e6f3a51e" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Business Analytics & MBA"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Global Management, FinTech Infrastructure & Marketing Strategy"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="b41283f086bbf1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Advanced Computing & AI"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Cybersecurity Frameworks, Data Science & Software Engineering"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="04f3ef32d456da" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Public Health & Nursing"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Healthcare Management, Clinical Practice & Biomedical Research"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="7a31bca1bc1173" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"FinTech & Accounting"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Financial Econometrics, Quantitative Banking & Risk Auditing"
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
                    "We guide you cleanly across every validation checkpoint to guarantee a confident visa clearance cycle."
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
                      {"Profile Evaluation & Conditional Offers"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Select matching higher courses and secure university conditional offers using your academic history transcripts."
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
                      {"Financial Verification & 28-Day Rule Management"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Ensure your required funds are stored in reliable bank environments complying strictly with UKVI rules."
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
                      {"Interview Cleansing & CAS Generation"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Clear institutional credibility checks to prompt universities to issue your final virtual CAS token."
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
                      {"Biometric Lodgement & Passport Labeling"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Complete official visa center appointments, clear healthcare immigration surcharges, and pick up your visa sticker."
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
                      "An overview of average pricing metrics across UK universities. Actual spending changes based on location, such as Inner or Outer London areas."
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
                              {"Average Annual Cost (GBP / Year)"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Public State Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"£9,000 – £18,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Private Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"£18,000 – £35,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Estimated Annual Living Expenses"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"£10,000 – £20,000 / year (Location Dependent)"}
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
                    "Get instant, reliable answers to the most common queries surrounding UK academic pathways."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <Disclosure
                  id="17bea7b7518711"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "How long can I stay in the UK to find work after graduation?"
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
                            "How long can I stay in the UK to find work after graduation?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Under the UK Graduate Route (Post-Study Work Visa), Bachelor's and Master's graduates can live and work in the UK for up to 2 years after completing their degree. Doctoral (PhD) graduates can stay for up to 3 years."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="b190a590f9971a"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"What is a CAS letter and when do I receive it?"}
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"What is a CAS letter and when do I receive it?"}
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "A Confirmation of Acceptance for Studies (CAS) is a unique virtual reference number issued by your UK university sponsor. It is generated after you accept your unconditional offer and fulfill deposit prerequisites, and it is mandatory for your Student Visa application."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="cc37c9df9ecf9f"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Are healthcare costs included in my UK visa process?"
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
                            "Are healthcare costs included in my UK visa process?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "International students must pay the Immigration Health Surcharge (IHS) as part of their online visa application fees. This gives you full access to the UK's National Health Service (NHS) hospital systems throughout your stay."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="3e2f4d308aba68"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Can I apply to UK universities without an IELTS score?"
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
                            "Can I apply to UK universities without an IELTS score?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Yes! Many UK universities accept alternative proof of English proficiency, such as high scores in your High School English curriculum, a medium-of-instruction certificate, or specialized English tests like PTE Academic and TOEFL."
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
                <span className="text-green-600">{"the UK?"}</span>
              </h2>
              <p className="text-slate-600 max-w-lg mx-auto mb-8 text-sm md:text-base">
                {
                  "Don't let complex visa updates or 28-day financial rules disrupt your plans. Let the experts at "
                }
                <strong>{"Pocomat Education Network Pvt. Ltd."}</strong>
                {" manage your setup."}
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
