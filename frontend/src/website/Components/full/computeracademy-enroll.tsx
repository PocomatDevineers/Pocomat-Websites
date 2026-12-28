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
export default function Full_computeracademy_enroll() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <section
          className="relative py-20 md:py-28 bg-[#f8fafc] min-h-screen flex items-center overflow-hidden text-slate-800"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.25]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          ></div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-4">
                {"Start Your Journey"}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight mb-4">
                {"Enroll "}
                <span className="text-green-600">{"Now"}</span>
              </h1>
              <p className="text-base text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed">
                {
                  "Fill out the form below to apply for admission at Pocomat Computer Academy. Our team will contact you to confirm your enrollment."
                }
              </p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 md:p-10 relative">
              <ReferenceForm kind="academy-enrollment" className="space-y-5">
                <>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                    >
                      {"Student Full Name"}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                          <ReferenceIcon name="4b52f125da0c9b" />
                        </div>
                      </div>
                      <Input
                        name="fullName"
                        id="fullName"
                        required={true}
                        placeholder="Your full name"
                        className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                        type="text"
                        defaultValue=""
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                      >
                        {"Phone Number"}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                            <ReferenceIcon name="5e304c657fc18b" />
                          </div>
                        </div>
                        <Input
                          name="phone"
                          id="phone"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={10}
                          required={true}
                          placeholder="Your phone number"
                          className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                          type="tel"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                      >
                        {"Email Address"}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                            <ReferenceIcon name="af43335827a9ab" />
                          </div>
                        </div>
                        <Input
                          name="email"
                          id="email"
                          required={true}
                          placeholder="name@example.com"
                          className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                          type="email"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="address"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                    >
                      {"Address"}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                          <ReferenceIcon name="3ebbb29202c5d2" />
                        </div>
                      </div>
                      <Input
                        name="address"
                        id="address"
                        required={true}
                        placeholder="Your address"
                        className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                        type="text"
                        defaultValue=""
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="qualification"
                        className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                      >
                        {"Education Qualification"}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                            <ReferenceIcon name="2a9ca101d11a88" />
                          </div>
                        </div>
                        <Select
                          name="qualification"
                          id="qualification"
                          required={true}
                          className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal appearance-none"
                        >
                          <option value="">{"Select qualification"}</option>
                          <option value="below-see">{"Below SEE"}</option>
                          <option value="see">{"SEE / SLC"}</option>
                          <option value="plus2">{"+2 / Intermediate"}</option>
                          <option value="bachelors">{"Bachelor's"}</option>
                          <option value="masters">{"Master's"}</option>
                          <option value="other">{"Other"}</option>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="course"
                        className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                      >
                        {"Course Selection"}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                            <ReferenceIcon name="1b876953e619b1" />
                          </div>
                        </div>
                        <Select
                          name="course"
                          defaultValue={selectedCourse}
                          id="course"
                          required={true}
                          className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal appearance-none"
                        >
                          <option value="">{"Select a course"}</option>
                          <option value="Professional Computer Course">
                            {"Professional Computer Course"}
                          </option>
                          <option value="Diploma In Computer Application">
                            {"Diploma In Computer Application"}
                          </option>
                          <option value="Accounting Courses">
                            {"Accounting Courses"}
                          </option>
                          <option value="Database Management">
                            {"Database Management"}
                          </option>
                          <option value="LokSewa Computer Course">
                            {"LokSewa Computer Course"}
                          </option>
                          <option value="Special Office Reception">
                            {"Special Office Reception"}
                          </option>
                          <option value="Graphic Design & Multimedia">
                            {"Graphic Design & Multimedia"}
                          </option>
                          <option value="Web Design & Development">
                            {"Web Design & Development"}
                          </option>
                          <option value="Programming & Coding">
                            {"Programming & Coding (C, C++, Java, Python)"}
                          </option>
                          <option value="Mastering Excel & Data Analysis">
                            {"Mastering Excel & Data Analysis"}
                          </option>
                          <option value="Hardware & Networking">
                            {"Hardware & Networking"}
                          </option>
                          <option value="Video Editing & Photography">
                            {"Video Editing & Photography"}
                          </option>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="preferredTime"
                        className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                      >
                        {"Preferred Time"}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                            <ReferenceIcon name="8a9c24289064c6" />
                          </div>
                        </div>
                        <Select
                          name="preferredTime"
                          id="preferredTime"
                          required={true}
                          className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal appearance-none"
                        >
                          <option value="">{"Select time"}</option>
                          <option value="morning">{"Morning"}</option>
                          <option value="day">{"Day"}</option>
                          <option value="evening">{"Evening"}</option>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="guardianName"
                        className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                      >
                        {"Guardian Name "}
                        <span className="text-slate-300 normal-case">
                          {"(optional)"}
                        </span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                            <ReferenceIcon name="18098593293b7d" />
                          </div>
                        </div>
                        <Input
                          name="guardian"
                          id="guardianName"
                          placeholder="Guardian name"
                          className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                          type="text"
                          defaultValue=""
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="notes"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                    >
                      {"Additional Notes "}
                      <span className="text-slate-300 normal-case">
                        {"(optional)"}
                      </span>
                    </label>
                    <div className="relative">
                      <div className="absolute top-3.5 left-3 pointer-events-none">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                          <ReferenceIcon name="1b876953e619b1" />
                        </div>
                      </div>
                      <Textarea
                        name="notes"
                        id="notes"
                        rows={3}
                        placeholder="Any special requests or additional information..."
                        className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm resize-none font-normal"
                      ></Textarea>
                    </div>
                  </div>
                  <SubmitButton
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-4 rounded-xl shadow-lg shadow-green-600/10 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <span>{"Submit Enrollment"}</span>
                    <ReferenceIcon name="6d4f81ca6cff19" />
                  </SubmitButton>
                </>
              </ReferenceForm>
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
