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
export default function QuotePage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  return (
    <>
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
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4">
              {"Get Started"}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
              {"Request a "}
              <span className="text-green-600">{"Free Quote"}</span>
            </h1>
            <p className="text-base text-slate-500 max-w-xl mx-auto">
              {
                "Tell us about your project and we'll provide a tailored quote within 24 hours."
              }
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 md:p-10 relative">
            <ReferenceForm kind="quote" className="space-y-5">
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                        placeholder="Your name"
                        className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal"
                        type="text"
                        defaultValue=""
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
                        placeholder="your@email.com"
                        className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal"
                        type="email"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                    >
                      {"Phone"}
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
                        className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal"
                        type="tel"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="service"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                    >
                      {"Service Needed"}
                    </label>
                    <Select
                      name="service"
                      id="service"
                      required={true}
                      className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal"
                    >
                      <option value="">{"Select service"}</option>
                      <option value="web-development">
                        {"Web Development"}
                      </option>
                      <option value="ui-ux-design">{"UI/UX Design"}</option>
                      <option value="graphic-design">{"Graphic Design"}</option>
                      <option value="seo-optimization">
                        {"SEO Optimization"}
                      </option>
                      <option value="custom-app-dev">
                        {"Custom App Development"}
                      </option>
                      <option value="ecommerce-solutions">
                        {"E-Commerce Solutions"}
                      </option>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="budget"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                    >
                      {"Budget"}
                    </label>
                    <Select
                      name="budget"
                      id="budget"
                      className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal"
                    >
                      <option value="">{"Select budget"}</option>
                      <option value="less-than-15k">
                        {"Less than Nrs 15,000"}
                      </option>
                      <option value="15k-30k">
                        {"Nrs 15,000 - Nrs 30,000"}
                      </option>
                      <option value="30k-50k">
                        {"Nrs 30,000 - Nrs 50,000"}
                      </option>
                      <option value="50k-plus">{"Nrs 50,000+"}</option>
                      <option value="not-sure">{"Not sure yet"}</option>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="timeline"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                  >
                    {"Desired Timeline"}
                  </label>
                  <Select
                    name="timeline"
                    id="timeline"
                    className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm font-normal"
                  >
                    <option value="">{"Select timeline"}</option>
                    <option value="asap">{"ASAP (urgent)"}</option>
                    <option value="1-2-weeks">{"1-2 weeks"}</option>
                    <option value="1-month">{"Within 1 month"}</option>
                    <option value="2-3-months">{"2-3 months"}</option>
                    <option value="flexible">{"Flexible / Not sure"}</option>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-400"
                  >
                    {"Project Details"}
                  </label>
                  <div className="relative">
                    <div className="absolute top-3.5 left-3 pointer-events-none">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                        <ReferenceIcon name="77c6d29035a8fb" />
                      </div>
                    </div>
                    <Textarea
                      name="details"
                      id="message"
                      required={true}
                      rows={4}
                      placeholder="Describe your project in detail — goals, features, design preferences, target audience, etc."
                      className="w-full bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-14 pr-4 py-3.5 focus:outline-none focus:border-green-600 focus:bg-white transition-all text-sm resize-none font-normal"
                    ></Textarea>
                  </div>
                </div>
                <SubmitButton
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm py-4 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span>{"Get My Free Quote"}</span>
                  <ReferenceIcon name="6d4f81ca6cff19" />
                </SubmitButton>
              </>
            </ReferenceForm>
          </div>
        </div>
      </section>
    </>
  );
}
