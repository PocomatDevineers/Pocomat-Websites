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
export default function Full_computeracademy_verification() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <style>
          {
            "\n        @keyframes fadeInUp {\n          from { opacity: 0; transform: translateY(24px); }\n          to { opacity: 1; transform: translateY(0); }\n        }\n        @keyframes fadeIn {\n          from { opacity: 0; }\n          to { opacity: 1; }\n        }\n        @keyframes scaleIn {\n          from { opacity: 0; transform: scale(0.9); }\n          to { opacity: 1; transform: scale(1); }\n        }\n        @keyframes pulseRing {\n          0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }\n          70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }\n          100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }\n        }\n        @keyframes shimmer {\n          0% { background-position: -200% 0; }\n          100% { background-position: 200% 0; }\n        }\n        @keyframes gradientShift {\n          0%, 100% { background-position: 0% 50%; }\n          50% { background-position: 100% 50%; }\n        }\n        @keyframes checkBounce {\n          0% { transform: scale(0); }\n          50% { transform: scale(1.2); }\n          100% { transform: scale(1); }\n        }\n        .anim-fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }\n        .anim-fade-in { animation: fadeIn 0.5s ease both; }\n        .anim-scale-in { animation: scaleIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }\n        .anim-pulse-ring { animation: pulseRing 2s infinite; }\n        .anim-check-bounce { animation: checkBounce 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }\n        .shimmer-bg {\n          background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);\n          background-size: 200% 100%;\n          animation: shimmer 1.5s infinite;\n        }\n        .gradient-animate {\n          background-size: 200% 200%;\n          animation: gradientShift 4s ease infinite;\n        }\n        @media print {\n          .no-print { display: none !important; }\n          section { padding: 20px 0 !important; min-height: auto !important; }\n        }\n      "
          }
        </style>
        <section
          className="relative py-20 md:py-28 min-h-screen flex items-center overflow-hidden text-slate-800"
          style={{ fontFamily: 'Inter, "Segoe UI", sans-serif' }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-50/80 via-slate-50 to-emerald-50/60"></div>
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>
            <div
              className="absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            ></div>
          </div>
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 w-full">
            <div className="text-center mb-10 anim-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5 shadow-lg shadow-green-600/20">
                <ReferenceIcon name="498b09dac91054" />
                <span>{"Official Verification Portal"}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-3 leading-tight">
                {"Credential "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                  {"Verification"}
                </span>
              </h1>
              <p className="text-base text-slate-500 max-w-md mx-auto leading-relaxed">
                {
                  "Validate official training certifications issued by Pocomat Computer Academy. Enter your certificate ID below."
                }
              </p>
            </div>
            <div
              className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/60 shadow-2xl shadow-slate-200/50 p-6 md:p-8 mb-8 anim-fade-in-up no-print"
              style={{ animationDelay: "0.1s" }}
            >
              <ReferenceForm kind="verification" className="space-y-3">
                <>
                  <label
                    htmlFor="certNumber"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400"
                  >
                    <ReferenceIcon name="73a9f244b9ba76" />
                    {"Enter Certificate ID"}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-grow group">
                      <Input
                        name="certificate"
                        id="certNumber"
                        placeholder="PCM-2026-0000"
                        className="w-full bg-slate-50 border-2 border-slate-200 text-slate-900 placeholder-slate-300 font-mono font-bold rounded-2xl px-5 py-4 focus:outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 transition-all uppercase tracking-widest text-sm group-hover:border-slate-300"
                        type="text"
                        defaultValue=""
                      />
                    </div>
                    <SubmitButton
                      type="submit"
                      className="bg-gradient-to-r from-slate-900 to-slate-800 hover:from-green-600 hover:to-emerald-600 text-white font-bold text-sm px-8 py-4 rounded-2xl shadow-lg shadow-slate-900/20 hover:shadow-green-600/30 transition-all duration-300 shrink-0 transform active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-2.5 min-w-[150px]"
                    >
                      <span>{"Verify"}</span>
                      <ReferenceIcon name="7663353d77a907" />
                    </SubmitButton>
                  </div>
                </>
              </ReferenceForm>
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
