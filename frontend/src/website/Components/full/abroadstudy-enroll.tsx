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
export default function Full_abroadstudy_enroll() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="min-h-[80vh] bg-slate-100 flex items-center justify-center py-12 px-4">
          <div className="min-h-screen bg-slate-50 pt-10 pb-28 md:pb-12 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-900 via-green-800 to-green-700 px-6 py-10 md:px-12 md:py-14 mb-10 shadow-lg">
                <ReferenceIcon name="16e6a40d9e1f6a" />
                <ReferenceIcon name="5aa7cb1aa5c559" />
                <div className="relative z-10 max-w-2xl">
                  <div className="flex items-center gap-2.5 mb-6">
                    <img
                      alt="Pocomat Abroad"
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-white/30"
                      src="/assets/reference/e2633c79292ed4.jpg"
                    />
                    <span className="text-white font-bold text-sm tracking-wide">
                      {"Pocomat Abroad"}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-green-300 uppercase tracking-[0.2em] mb-3">
                    {"Free Eligibility Check"}
                  </p>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3 leading-tight">
                    {"Check Your Study Abroad Eligibility"}
                  </h1>
                  <p className="text-sm md:text-base text-green-100 font-medium leading-relaxed mb-6 max-w-lg">
                    {
                      "Fill in your details and our counselors will share your eligibility score via WhatsApp or Email within 24 hours."
                    }
                  </p>
                  <div className="flex flex-wrap gap-2.5 text-xs font-bold text-white">
                    <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <ReferenceIcon name="e297627c6b4b30" />
                      {" Takes less than 2 minutes"}
                    </span>
                    <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <ReferenceIcon name="e297627c6b4b30" />
                      {" 100% confidential & secure"}
                    </span>
                    <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <ReferenceIcon name="e297627c6b4b30" />
                      {" Trusted by 5000+ students"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div
                  id="eligibility-form"
                  className="scroll-mt-6 lg:col-span-7 bg-white rounded-2xl border-2 border-green-500 p-6 md:p-8 shadow-sm"
                >
                  <p className="text-sm font-semibold text-slate-500 mb-6">
                    {"Please fill in the details below"}
                  </p>
                  <ReferenceForm kind="study-eligibility" className="space-y-6">
                    <>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-green-50 text-green-600 flex items-center justify-center text-xs shrink-0">
                            <ReferenceIcon name="10eb6191064dfd" />
                          </span>
                          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest">
                            {"Personal Details"}
                          </h3>
                          <span className="flex-1 h-px bg-slate-100"></span>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Full Name*"}
                          </label>
                          <Input
                            name="fullName"
                            required={true}
                            placeholder="Enter Your Full Name"
                            className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 placeholder:text-slate-300 transition-all"
                            type="text"
                            defaultValue=""
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Phone Number* (WhatsApp preferred)"}
                          </label>
                          <Input
                            name="phone"
                            required={true}
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={10}
                            placeholder="98XXXXXXXX"
                            className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 placeholder:text-slate-300 transition-all"
                            type="tel"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Email Address*"}
                          </label>
                          <Input
                            name="email"
                            required={true}
                            placeholder="Enter Your Email Address"
                            className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 placeholder:text-slate-300 transition-all"
                            type="email"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-green-50 text-green-600 flex items-center justify-center text-xs shrink-0">
                            <ReferenceIcon name="04f3ef32d456da" />
                          </span>
                          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest">
                            {"Academic Background"}
                          </h3>
                          <span className="flex-1 h-px bg-slate-100"></span>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Highest Qualification*"}
                          </label>
                          <div className="relative">
                            <Select
                              name="qualification"
                              required={true}
                              className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 transition-all"
                            >
                              <option value="">{"Select Qualification"}</option>
                              <option value="+2 / A levels">
                                {"+2 / A levels"}
                              </option>
                              <option value="Bachelors">{"Bachelors"}</option>
                              <option value="Masters">{"Masters"}</option>
                              <option value="Other">{"Other"}</option>
                            </Select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-green-600 font-bold">
                              {"▼"}
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Percentage / GPA*"}
                          </label>
                          <Input
                            name="gpa"
                            required={true}
                            placeholder="e.g. 65% or 3.2 GPA"
                            className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 placeholder:text-slate-300 transition-all"
                            type="text"
                            defaultValue=""
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Year of Completion*"}
                          </label>
                          <div className="relative">
                            <Select
                              name="completionYear"
                              required={true}
                              className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 transition-all"
                            >
                              <option value="">{"Select Year"}</option>
                              <option value="2026">{"2026"}</option>
                              <option value="2025">{"2025"}</option>
                              <option value="2024">{"2024"}</option>
                              <option value="2023">{"2023"}</option>
                              <option value="2022">{"2022"}</option>
                              <option value="2021">{"2021"}</option>
                              <option value="2020">{"2020"}</option>
                              <option value="2019">{"2019"}</option>
                              <option value="2018">{"2018"}</option>
                              <option value="2017">{"2017"}</option>
                              <option value="2016">{"2016"}</option>
                              <option value="2015">{"2015"}</option>
                            </Select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-green-600 font-bold">
                              {"▼"}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-green-50 text-green-600 flex items-center justify-center text-xs shrink-0">
                            <ReferenceIcon name="d4220d93c0e90d" />
                          </span>
                          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest">
                            {"Study Preferences"}
                          </h3>
                          <span className="flex-1 h-px bg-slate-100"></span>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Preferred Study Destination*"}
                          </label>
                          <div className="relative">
                            <Select
                              name="destination"
                              required={true}
                              className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 transition-all"
                            >
                              <option value="">{"Select country"}</option>
                              <option value="UK">{"UK"}</option>
                              <option value="USA">{"USA"}</option>
                              <option value="Germany">{"Germany"}</option>
                              <option value="Hungary">{"Hungary"}</option>
                              <option value="Ireland">{"Ireland"}</option>
                              <option value="Australia">{"Australia"}</option>
                              <option value="New Zealand">
                                {"New Zealand"}
                              </option>
                              <option value="Malta">{"Malta"}</option>
                              <option value="Denmark">{"Denmark"}</option>
                            </Select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-green-600 font-bold">
                              {"▼"}
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Intake (Optional)"}
                          </label>
                          <div className="relative">
                            <Select
                              name="intake"
                              className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 transition-all"
                            >
                              <option value="">{"Select Intake"}</option>
                              <option value="Feb">{"Feb"}</option>
                              <option value="July">{"July"}</option>
                              <option value="Nov">{"Nov"}</option>
                              <option value="Other">{"Other"}</option>
                            </Select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-green-600 font-bold">
                              {"▼"}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-lg bg-green-50 text-green-600 flex items-center justify-center text-xs shrink-0">
                            <ReferenceIcon name="ba037f8105f024" />
                          </span>
                          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest">
                            {"English Proficiency"}
                          </h3>
                          <span className="flex-1 h-px bg-slate-100"></span>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5">
                            {"Have you taken an English test?*"}
                          </label>
                          <div className="relative">
                            <Select
                              name="takenTest"
                              required={true}
                              className="w-full text-sm px-4 py-3 border border-green-400 focus:border-green-600 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 transition-all"
                            >
                              <option value="">{"Select Option"}</option>
                              <option value="Yes">{"Yes"}</option>
                              <option value="No">{"No"}</option>
                            </Select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-green-600 font-bold">
                              {"▼"}
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">
                              {"Test Type (If taken)"}
                            </label>
                            <div className="relative">
                              <Select
                                name="testType"
                                className="w-full text-sm px-4 py-3 border border-slate-300 disabled:border-slate-200 focus:border-slate-500 rounded-lg bg-white appearance-none focus:outline-none text-slate-800 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
                              >
                                <option value="">{"Select Test"}</option>
                                <option value="IELTS">{"IELTS"}</option>
                                <option value="PTE">{"PTE"}</option>
                                <option value="Duolingo">{"Duolingo"}</option>
                              </Select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                {"▼"}
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1.5">
                              {"Score If Taken"}
                            </label>
                            <Input
                              name="score"
                              placeholder="e.g. IELTS 6.5 / PTE 56"
                              className="w-full text-sm px-4 py-3 border border-green-400 disabled:border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-green-500 text-slate-800 disabled:bg-slate-50 disabled:placeholder:text-slate-300 transition-all"
                              type="text"
                              defaultValue=""
                            />
                          </div>
                        </div>
                      </div>
                      <div className="pt-1">
                        <label className="inline-flex items-start text-xs font-semibold text-slate-600 cursor-pointer select-none">
                          <Input
                            name="consent"
                            required={true}
                            className="text-green-600 focus:ring-green-500 w-4 h-4 mr-2.5 rounded border-slate-300 mt-0.5"
                            type="checkbox"
                          />
                          <span>
                            {
                              "I agree to be contacted by counselors for tracking eligibility matching parameters.*"
                            }
                          </span>
                        </label>
                      </div>
                      <div className="pt-2">
                        <SubmitButton
                          type="submit"
                          className="group w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-md shadow-orange-500/20 transition-all duration-150 text-sm uppercase tracking-wider"
                        >
                          {"Submit & Check My Eligibility"}
                          <ReferenceIcon name="d3bec870303479" />
                        </SubmitButton>
                        <div className="text-center mt-3">
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                            <ReferenceIcon name="d31a1409e90635" />
                            {
                              " Your information is secure and will not be shared."
                            }
                          </span>
                          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                            {
                              "Our team will contact you with your eligibility score via WhatsApp or Email within 24 hours."
                            }
                          </p>
                        </div>
                      </div>
                    </>
                  </ReferenceForm>
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white rounded-2xl border-2 border-green-500 p-6 shadow-sm">
                    <h3 className="text-lg font-extrabold text-green-600 mb-5 tracking-tight">
                      {"What Happens Next?"}
                    </h3>
                    <div className="relative space-y-5">
                      <div className="absolute left-4 top-4 bottom-4 w-px bg-green-100"></div>
                      <div className="flex gap-4 items-start">
                        <div className="relative z-10 w-8 h-8 rounded-full bg-green-50 ring-1 ring-green-100 flex items-center justify-center text-green-600 font-bold shrink-0 mt-0.5">
                          <ReferenceIcon name="4a7efc3ab2342b" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-800 tracking-wide">
                            {"We Review Your Profile"}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium mt-0.5 leading-relaxed">
                            {"Our experts go through your details closely."}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="relative z-10 w-8 h-8 rounded-full bg-green-50 ring-1 ring-green-100 flex items-center justify-center text-green-600 font-bold shrink-0 mt-0.5">
                          <ReferenceIcon name="edb5e4f67274af" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-800 tracking-wide">
                            {"You Get Your Eligibility Score"}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium mt-0.5 leading-relaxed">
                            {"We send your result via WhatsApp & email."}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="relative z-10 w-8 h-8 rounded-full bg-green-50 ring-1 ring-green-100 flex items-center justify-center text-green-600 font-bold shrink-0 mt-0.5">
                          <ReferenceIcon name="c90dfcca58ecf8" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-800 tracking-wide">
                            {"Expert Guidance"}
                          </h4>
                          <p className="text-xs text-slate-500 font-medium mt-0.5 leading-relaxed">
                            {
                              "Personalized advice on the best-fit option for your journey."
                            }
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center border-2 border-green-500 shadow-sm relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-green-600/5 to-transparent pointer-events-none"></div>
                    <div className="text-center z-10 flex flex-col items-center">
                      <img
                        alt="Pocomat Logo"
                        className="w-28 h-28 object-contain mb-3"
                        src="/assets/reference/e2633c79292ed4.jpg"
                      />
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">
                        {"Pocomat Abroad"}
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl border-2 border-green-500 p-6 shadow-sm">
                    <div className="flex items-center gap-1 text-amber-400 mb-3">
                      <ReferenceIcon name="b9fa8cdb8683a6" />
                      <ReferenceIcon name="b9fa8cdb8683a6" />
                      <ReferenceIcon name="b9fa8cdb8683a6" />
                      <ReferenceIcon name="b9fa8cdb8683a6" />
                      <ReferenceIcon name="b9fa8cdb8683a6" />
                    </div>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed  mb-3">
                      {
                        '"Pocomat made my visa process so much easier — I had my eligibility score the same day."'
                      }
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      {"Sushant R. "}
                      <span className="text-slate-400 font-medium">
                        {"· Admitted to University of Melbourne"}
                      </span>
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl border-2 border-green-500 p-6 shadow-sm">
                    <h3 className="text-lg font-extrabold text-green-600 mb-2 tracking-tight">
                      {"Need Help?"}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mb-4">
                      {
                        "Chat with our counselors live on WhatsApp for quicker resolution."
                      }
                    </p>
                    <div className="space-y-3">
                      <a
                        href="https://wa.me/9813921702"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors shadow-sm"
                      >
                        <ReferenceIcon name="7d99265057cfd4" />
                        {" Chat on WhatsApp"}
                      </a>
                      <div className="flex items-center justify-center gap-1.5 pt-1">
                        <ReferenceIcon name="633a0783b722e2" />
                        <span className="text-xs font-bold text-slate-700">
                          {"Call Us Anytime:"}
                        </span>
                        <a
                          href="tel:+9779813921702"
                          className="text-xs font-black text-slate-600 hover:underline"
                        >
                          {"+977 – 9813921702"}
                        </a>
                      </div>
                      <Button
                        className="flex items-center justify-center bg-orange-400 hover:bg-orange-500 text-white font-extrabold text-xs py-2.5 px-4 rounded-lg tracking-wider uppercase transition-all shadow-sm w-full"
                        onClick={() => openModal("Book Consultation")}
                      >
                        {"Book a Free Counselling Session"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 rounded-2xl bg-white p-6 md:p-8 mt-12 text-center shadow-xl">
                <div className="group flex flex-col items-center px-2 md:border-r border-slate-100">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-green-50 to-green-100 ring-1 ring-green-200 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:shadow-green-200/60">
                    <ReferenceIcon name="bac9edaf89f024" />
                  </div>
                  <p className="text-2xl md:text-3xl font-black text-green-600 leading-none">
                    {"5000+"}
                  </p>
                  <p className="text-xs font-bold text-slate-400 mt-1.5 uppercase tracking-wide">
                    {"Students Guided"}
                  </p>
                </div>
                <div className="group flex flex-col items-center px-2 md:border-r border-slate-100">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-green-50 to-green-100 ring-1 ring-green-200 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:shadow-green-200/60">
                    <ReferenceIcon name="e1c558ea4e0339" />
                  </div>
                  <p className="text-2xl md:text-3xl font-black text-green-600 leading-none">
                    {"98%"}
                  </p>
                  <p className="text-xs font-bold text-slate-400 mt-1.5 uppercase tracking-wide">
                    {"Visa Success Rate"}
                  </p>
                </div>
                <div className="group flex flex-col items-center px-2 md:border-r border-slate-100">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-green-50 to-green-100 ring-1 ring-green-200 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:shadow-green-200/60">
                    <ReferenceIcon name="38857c30b681f2" />
                  </div>
                  <p className="text-2xl md:text-3xl font-black text-green-600 leading-none">
                    {"150+"}
                  </p>
                  <p className="text-xs font-bold text-slate-400 mt-1.5 uppercase tracking-wide">
                    {"University Partners"}
                  </p>
                </div>
                <div className="group flex flex-col items-center px-2 ">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-green-50 to-green-100 ring-1 ring-green-200 flex items-center justify-center mb-4 transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-md group-hover:shadow-green-200/60">
                    <ReferenceIcon name="5132a43745cddf" />
                  </div>
                  <p className="text-2xl md:text-3xl font-black text-green-600 leading-none">
                    {"10+"}
                  </p>
                  <p className="text-xs font-bold text-slate-400 mt-1.5 uppercase tracking-wide">
                    {"Years Experience"}
                  </p>
                </div>
              </div>
              <p className="text-center text-[11px] font-semibold text-slate-400 mt-4 uppercase tracking-wider">
                {
                  "We value your privacy. Your details are safe with our global evaluation systems."
                }
              </p>
            </div>
            <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-3 flex gap-3">
              <a
                href="#eligibility-form"
                className="flex-1 flex items-center justify-center gap-2 bg-orange-500 active:bg-orange-600 text-white font-extrabold text-xs py-3 rounded-xl uppercase tracking-wide"
              >
                {"Check Eligibility"}
              </a>
              <a
                href="https://wa.me/9813921702"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-green-600 active:bg-green-700 text-white rounded-xl shrink-0"
              >
                <ReferenceIcon name="fcdd9e5286e3f1" />
              </a>
            </div>
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
