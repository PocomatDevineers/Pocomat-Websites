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
export default function Full_abroadstudy_destination__Europe() {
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
                    <span className="text-green-600">{"Europe."}</span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                    {
                      "Explore elite, research-driven public university networks with low-cost tuition, rich heritage, and unparalleled cross-border career pathways across the Schengen Zone with "
                    }
                    <strong>{"Pocomat Education Network"}</strong>
                    {"."}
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
                        {"29"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Schengen States"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"12-18Mo"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Stay-Back Visa"}
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {"Low Cost"}
                      </p>
                      <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                        {"Public Tuition"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full aspect-[4/5] md:aspect-square">
                    <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Historic European Architecture"
                        src="/assets/reference/3984258facafd2.jpg"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 w-3/5 h-1/2 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white">
                      <img
                        className="w-full h-full object-cover"
                        alt="Student Life in Europe"
                        src="/assets/reference/1099788582e30e.jpg"
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold text-green-700 uppercase">
                        {"Euro Campus Life"}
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
                    "Europe stands at the pinnacle of global research, offering an unmatched combination of subsidized public tuition models and historical lifestyle contexts. Through the uniform"
                  }
                  <span className="text-green-600 font-semibold">
                    {" Bologna Process"}
                  </span>
                  {
                    ", your structural degrees are mutually accredited across the globe. At "
                  }
                  <strong>{"Pocomat Education Network"}</strong>
                  {
                    ", we verify your academic credits to smooth your transition directly into high-tier European corporate environments."
                  }
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Subsidized Public Universities"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Access world-renowned higher institutions offering low to completely zero tuition models for global applicants."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Schengen Visa Freedom"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Live and seamlessly travel through 29 European borders without internal customs checkpoints using a singular visa asset."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Bologna-Compliant Syllabi"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Receive globally respected qualifications mapped strictly under standard European ECTS transfer point frameworks."
                      }
                    </p>
                  </div>
                  <div className="group p-6 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all">
                    <h4 className="font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                      {"Post-Study Corporate Entry"}
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {
                        "Utilize flexible, multi-month post-study allowances specifically engineered to attract global talent into European tech capitals."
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
                        {"Valid Passport & Structured SOP Intent"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"IELTS (6.0+) or Equivalent PTE Academic Scores"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"Academic Documents & Certification (Min 2.5+ GPA)"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"Blocked Account or Verifiable Financial Fund Sources"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"Schengen Standard Travel Health Cover Coverage"}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 text-slate-300">
                      <ReferenceIcon name="838d813f095628" />
                      <span className="text-sm">
                        {"Official Institutional Acceptance / Admission Letter"}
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
                      alt="EU Flag"
                      src="/assets/reference/1099788582e30e.jpg"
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
                            {"September (Winter) / March (Summer)"}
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
                            {"6 - 12 Weeks Average"}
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
                            {"National D Visa (Schengen Student)"}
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
                        "Connect with our dedicated counselors at Pocomat Education Network to finalize your European application mapping."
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
                    "European programs blend deep theoretical research directly with industrial practice, offering competitive advantages globally."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="8be366e6f3a51e" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Automotive & Engineering"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {"Mechatronics, Mechanical Design & Sustainable Systems"}
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="b41283f086bbf1" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Data Science & Logistics"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Supply Chain Analytics, AI Engineering & Advanced Computing"
                    }
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="04f3ef32d456da" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"Renewable Energy tech"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {"Solar Engineering, Environmental Science & Wind Tech"}
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-green-600 flex items-center justify-center text-xl mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <ReferenceIcon name="7a31bca1bc1173" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2 min-h-[3.5rem]">
                    {"International Business"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {
                      "Global Trade Logistics, FinTech Systems & European Management"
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
                    "We guide you cleanly across every checkpoint to secure your Schengen-wide onboarding cycle."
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
                      {"Profile Screening & Target Country Mapping"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Identify key destinations (such as Germany, France, or Malta) fitting your academic scores and local language goals."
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
                      {"VPD Validation & Uni Assist Submissions"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Verify previous high school or undergraduate diplomas under European standard validation procedures."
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
                      {"Financial Blocked Account Allocation"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Construct verifiable living cost profiles through standardized banking structures required for European embassies."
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
                      {"National Visa Lodgement & Enrollment"}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {
                        "Complete consular verification slots, organize health covers, and secure your passport entry visa sticker."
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
                      "An overview of average pricing metrics across public and private European entities. Actual spending changes based on state locations."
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
                              {"Average Annual Cost (EUR / Year)"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Public State Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"€500 – €5,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Private Universities"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"€8,000 – €20,000 / year"}
                            </td>
                          </tr>
                          <tr>
                            <td className="px-6 py-4 font-medium text-white">
                              {"Estimated Annual Living Expenses"}
                            </td>
                            <td className="px-6 py-4 text-green-400">
                              {"€10,000 – €16,000 / year (Location Dependent)"}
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
                    "Get instant, reliable answers to the most common queries surrounding European academic pathways."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <Disclosure
                  id="acc9f5242f2ac8"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Can I study in Europe without learning the local language?"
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
                            "Can I study in Europe without learning the local language?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Yes! There are thousands of fully English-taught Bachelor's and Master's programs across Europe, particularly in countries like Germany, France, the Netherlands, and Malta."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="8af4b2ff9ac67e"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "What are the working hour limitations for students in the EU?"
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
                            "What are the working hour limitations for students in the EU?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Most Schengen countries allow international students to work part-time, typically around 20 hours per week during semesters and full-time during official semester breaks."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="d3200fa835bc8f"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"How does the post-study residence visa work?"}
                        </span>
                        <ReferenceIcon name="1a8fef2769b010" />
                      </Button>
                    </div>
                  }
                  opened={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {"How does the post-study residence visa work?"}
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "Upon graduation, countries like Germany and France offer a 12 to 18-month job-seeking visa, allowing you to secure a corporate contract and change your status to a residency work permit."
                        }
                      </div>
                    </div>
                  }
                />
                <Disclosure
                  id="6c068cbc46dee2"
                  closed={
                    <div className="border border-slate-200 rounded-xl overflow-hidden transition-all">
                      <Button className="w-full px-6 py-5 flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors text-left">
                        <span className="font-bold text-slate-800">
                          {
                            "Do I need a separate visa to visit neighboring European countries?"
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
                            "Do I need a separate visa to visit neighboring European countries?"
                          }
                        </span>
                        <ReferenceIcon name="5b00ff0f97939c" />
                      </Button>
                      <div className="px-6 py-5 bg-white border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {
                          "No. Your European Student Visa grants you full Schengen-wide mobility, allowing you to travel across all 29 Schengen member states without additional border checks."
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
                <span className="text-green-600">{"Europe?"}</span>
              </h2>
              <p className="text-slate-600 max-w-lg mx-auto mb-8 text-sm md:text-base">
                {
                  "Don't get lost in translation with complex visa paperwork. Let the experts at "
                }
                <strong>{"Pocomat Education Network Pvt. Ltd."}</strong>
                {" orchestrate your application today."}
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
