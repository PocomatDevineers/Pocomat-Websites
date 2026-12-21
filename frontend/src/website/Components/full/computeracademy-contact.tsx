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
export default function Full_computeracademy_contact() {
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
          <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-8">
                <div>
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4">
                    {"Contact Us"}
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight mb-4">
                    {"Get in Touch "}
                    <br />
                    {"with "}
                    <span className="text-green-600">{"Pocomat"}</span>
                  </h1>
                  <p className="text-base text-slate-500 font-normal leading-relaxed">
                    {
                      "Have questions about our courses, schedules, or anything else? Reach out to us and we will get back to you promptly."
                    }
                  </p>
                </div>
                <div className="space-y-4">
                  <a
                    href="tel:9856068260"
                    className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/70 shadow-sm hover:border-green-600 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-all duration-300 shrink-0 shadow-sm">
                      <ReferenceIcon name="e05f67b277b43f" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {"Phone"}
                      </h4>
                      <p className="text-slate-950 font-bold text-base mt-0.5 tracking-tight">
                        {"9856068260"}
                      </p>
                    </div>
                  </a>
                  <a
                    href="tel:+9779827161010"
                    className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/70 shadow-sm hover:border-green-600 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-all duration-300 shrink-0 shadow-sm">
                      <ReferenceIcon name="e05f67b277b43f" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {"Phone"}
                      </h4>
                      <p className="text-slate-950 font-bold text-base mt-0.5 tracking-tight">
                        {"+977 982-7161010"}
                      </p>
                    </div>
                  </a>
                  <a
                    href="mailto:info@pocomat.com"
                    className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/70 shadow-sm hover:border-green-600 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 transition-all duration-300 shrink-0 shadow-sm">
                      <ReferenceIcon name="9f809c369ea9d6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {"Email"}
                      </h4>
                      <p className="text-slate-950 font-bold text-base mt-0.5 tracking-tight">
                        {"info@pocomat.com"}
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/70 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0 shadow-sm">
                      <ReferenceIcon name="46c8078ab84941" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {"Address"}
                      </h4>
                      <p className="text-slate-950 font-bold text-base mt-0.5 tracking-tight">
                        {"Mahendrapool-9, Pokhara, Nepal"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.facebook.com/Pocomat34695"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-200 shadow-sm"
                  >
                    <ReferenceIcon name="cb7de46a3a93b6" />
                  </a>
                  <a
                    href="https://www.instagram.com/pocomat9/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-200 shadow-sm"
                  >
                    <ReferenceIcon name="1d4b62387ada61" />
                  </a>
                  <a
                    href="https://youtube.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-200 shadow-sm"
                  >
                    <ReferenceIcon name="798a4dbf8938fd" />
                  </a>
                  <a
                    href="https://tiktok.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-green-600 hover:text-white hover:border-green-600 transition-all duration-200 shadow-sm"
                  >
                    <ReferenceIcon name="3a59951e387450" />
                  </a>
                </div>
                <div className="w-full h-64 rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-white p-2">
                  <iframe
                    title="Pocomat Education Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.486254985366!2d83.98867997552784!3d28.222917275890964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995951b639e3b89%3A0x4ce7e74684da5758!2sPocomat%20Education%20Computer%20%26%20Management%20Training%20Pvt.%20Ltc.!5e0!3m2!1sen!2snp!4v1781519267582!5m2!1sen!2snp"
                    className="w-full h-full rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 ease-out contrast-[1.05]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{ border: "0px" }}
                  ></iframe>
                </div>
              </div>
              <div className="lg:col-span-7 w-full">
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 md:p-10 relative">
                  <ReferenceForm kind="academy-contact" className="space-y-5">
                    <>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="name"
                          className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                        >
                          {"Full Name"}
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                              <ReferenceIcon name="4b52f125da0c9b" />
                            </div>
                          </div>
                          <Input
                            name="fullName"
                            id="name"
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
                              placeholder="name@example.com"
                              className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                              type="email"
                            />
                          </div>
                        </div>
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
                              placeholder="Your phone number"
                              className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                              type="tel"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold uppercase tracking-wide text-slate-400">
                          {"Subject"}
                        </label>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all bg-slate-50 text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                            data-subject="Professional Computer Course"
                          >
                            {"Professional Computer Course"}
                          </Button>
                          <Button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all bg-slate-50 text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                            data-subject="Diploma In Computer"
                          >
                            {"Diploma In Computer"}
                          </Button>
                          <Button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all bg-slate-50 text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                            data-subject="Accounting Courses"
                          >
                            {"Accounting Courses"}
                          </Button>
                          <Button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all bg-slate-50 text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                            data-subject="Database Management"
                          >
                            {"Database Management"}
                          </Button>
                          <Button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all bg-slate-50 text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                            data-subject="LokSewa Computer"
                          >
                            {"LokSewa Computer"}
                          </Button>
                          <Button
                            type="button"
                            className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all bg-slate-50 text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                            data-subject="Special Office Reception"
                          >
                            {"Special Office Reception"}
                          </Button>
                        </div>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                              <ReferenceIcon name="8a9c24289064c6" />
                            </div>
                          </div>
                          <Input
                            name="subject"
                            id="subject"
                            placeholder="Or type a custom subject..."
                            className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-600/[0.02] transition-all text-sm font-normal"
                            type="text"
                            defaultValue=""
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="message"
                          className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                        >
                          {"Message"}
                        </label>
                        <div className="relative">
                          <div className="absolute top-3.5 left-3 pointer-events-none">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                              <ReferenceIcon name="77c6d29035a8fb" />
                            </div>
                          </div>
                          <Textarea
                            name="message"
                            id="message"
                            required={true}
                            rows={4}
                            placeholder="Tell us how we can help you..."
                            className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm resize-none font-normal"
                          ></Textarea>
                        </div>
                      </div>
                      <SubmitButton
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-4 rounded-xl shadow-lg shadow-green-600/10 transition-all duration-200 flex items-center justify-center gap-2"
                      >
                        <span>{"Send Message"}</span>
                        <ReferenceIcon name="6d4f81ca6cff19" />
                      </SubmitButton>
                    </>
                  </ReferenceForm>
                </div>
              </div>
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
