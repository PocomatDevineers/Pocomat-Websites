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
export default function Full_academy_home() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="w-full">
          <section className="hero-section">
            <div className="hero-grid" aria-hidden="true"></div>
            <div className="hero-inner">
              <div className="hero-left">
                <div className="hero-logo-wrap">
                  <img
                    alt="Pocomat logo"
                    className="hero-logo"
                    src="/assets/reference/ef7d7354fbc9a5.jpg"
                  />
                  <div className="hero-logo-text">
                    <span className="hero-logo-name">{"POCOMAT"}</span>
                    <span className="hero-logo-sub">
                      {"Computer & & Management Training Pvt. Ltd."}
                    </span>
                  </div>
                </div>
                <p className="hero-eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true"></span>
                  {"Mahendrapool-9, Pokhara"}
                </p>
                <h1 className="hero-headline">
                  {"The Future"}
                  <br />
                  <span className="headline-accent">{"Begins Here."}</span>
                </h1>
                <p className="hero-sub">
                  {
                    "Pokhara's most trusted centre for tech skills, professional training, abroad study, and digital services — all under one roof."
                  }
                </p>
                <div className="hero-ctas">
                  <Link className="btn-primary" to="/computeracademy-courses">
                    {"View All Courses"}
                    <ReferenceIcon name="9650822d354df5" />
                  </Link>
                  <a href="tel:9856068260" className="btn-outline">
                    <ReferenceIcon name="f4a05c15168719" />
                    {"9856068260"}
                  </a>
                  <a href="tel:+9779827161010" className="btn-outline">
                    <ReferenceIcon name="f4a05c15168719" />
                    {"+977 982-7161010"}
                  </a>
                </div>
                <div className="hero-stats">
                  <div className="stat">
                    <span className="stat-num">{"1000+"}</span>
                    <span className="stat-label">{"Students"}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-num">{"15+"}</span>
                    <span className="stat-label">{"Programs"}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-num">{"10+"}</span>
                    <span className="stat-label">{"Years"}</span>
                  </div>
                </div>
              </div>
              <div className="hero-right">
                <div className="hero-image-container">
                  <img
                    alt="Pocomat Institute Logo Showcase"
                    className="img-main"
                    src="/assets/reference/ef7d7354fbc9a5.jpg"
                  />
                  <div className="img-badge">
                    <span className="badge-icon">{"🎓"}</span>
                    <span>{"Now Enrolling 2026"}</span>
                  </div>
                </div>
                <div className="services-card">
                  <p className="services-label">{"Our Core Specializations"}</p>
                  <div className="ticker-track">
                    <div className="ticker-inner ticker-ltr">
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/e1fcc8536e5736.png"
                        />
                        {"Mastering Excel"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cf8e22649b5a35.png"
                        />
                        {"Video Editing"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/74104e694787cc.png"
                        />
                        {"Accountant Training"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cf8e22649b5a35.png"
                        />
                        {"Photography Training"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/e1fcc8536e5736.png"
                        />
                        {"Mastering Excel"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cf8e22649b5a35.png"
                        />
                        {"Video Editing"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/74104e694787cc.png"
                        />
                        {"Accountant Training"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cf8e22649b5a35.png"
                        />
                        {"Photography Training"}
                      </span>
                    </div>
                  </div>
                  <div className="ticker-track">
                    <div className="ticker-inner ticker-rtl">
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/3edbec526bd692.png"
                        />
                        {"IELTS / TOEFL / PTE"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/81c64193719c76.png"
                        />
                        {"Lok Sewa Preparation"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/2c019bcd781284.png"
                        />
                        {"Abroad Study"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/834a245e0f2f09.png"
                        />
                        {"Tuition Classes"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/5038a9fb89b3f7.png"
                        />
                        {"Company Register"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/8fb6e0a9f711e8.png"
                        />
                        {"Online Services"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/3edbec526bd692.png"
                        />
                        {"IELTS / TOEFL / PTE"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/81c64193719c76.png"
                        />
                        {"Lok Sewa Preparation"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/2c019bcd781284.png"
                        />
                        {"Abroad Study"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/834a245e0f2f09.png"
                        />
                        {"Tuition Classes"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/5038a9fb89b3f7.png"
                        />
                        {"Company Register"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/8fb6e0a9f711e8.png"
                        />
                        {"Online Services"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <style>
              {
                "\n        .hero-section {\n          position: relative;\n          min-height: calc(100vh - 70px); /* Adjusts perfectly below your navigation header */\n          background: #fafbfc;\n          display: flex;\n          align-items: center;\n          overflow: hidden;\n          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n          padding: 2rem 0;\n        }\n\n        .hero-grid {\n          position: absolute;\n          inset: 0;\n          background-image:\n            linear-gradient(rgba(22, 163, 74, 0.03) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(22, 163, 74, 0.03) 1px, transparent 1px);\n          background-size: 40px 40px;\n          pointer-events: none;\n        }\n\n        .hero-inner {\n          position: relative;\n          z-index: 2;\n          max-width: 1280px;\n          width: 100%;\n          margin: 0 auto;\n          padding: 0 16px;\n          display: grid;\n          grid-template-columns: 1.1fr 0.9fr; /* Locks the column widths cleanly */\n          gap: 4rem;\n          align-items: center;\n        }\n\n        /* ── LEFT SIDE TYPOGRAPHY CONTROL ── */\n        .hero-left {\n          display: flex;\n          flex-direction: column;\n          gap: 1.5rem;\n          min-width: 0; /* Prevents text elements from stretching parent containers */\n        }\n\n        /* Fixed dimensions for top-left mini header brand card */\n        .hero-logo-wrap {\n          display: flex;\n          align-items: center;\n          gap: 10px;\n          background: #ffffff;\n          padding: 6px 14px 6px 6px;\n          border-radius: 30px;\n          width: fit-content;\n          border: 1px solid #e2e8f0;\n        }\n\n        .hero-logo {\n          width: 26px;\n          height: 26px;\n          object-fit: cover;\n          border-radius: 50%;\n        }\n\n        .hero-logo-text {\n          display: flex;\n          flex-direction: column;\n          line-height: 1.1;\n        }\n\n        .hero-logo-name {\n          font-size: 11px;\n          font-weight: 800;\n          letter-spacing: 1.5px;\n          color: #16a34a;\n        }\n\n        .hero-logo-sub {\n          font-size: 9px;\n          font-weight: 500;\n          color: #64748b;\n          white-space: nowrap;\n        }\n\n        .hero-eyebrow {\n          display: flex;\n          align-items: center;\n          gap: 8px;\n          font-size: 11px;\n          font-weight: 700;\n          letter-spacing: 1px;\n          color: #16a34a;\n          text-transform: uppercase;\n          margin: 0;\n        }\n\n        .eyebrow-dot {\n          width: 6px;\n          height: 6px;\n          border-radius: 50%;\n          background: #16a34a;\n          display: inline-block;\n          animation: blink 2s ease-in-out infinite;\n        }\n\n        @keyframes blink {\n          0%, 100% { opacity: 1; }\n          50%       { opacity: 0.4; }\n        }\n\n        .hero-headline {\n          font-size: clamp(2.3rem, 4.2vw, 3.5rem);\n          font-weight: 800;\n          line-height: 1.15;\n          letter-spacing: -0.02em;\n          color: #0f172a;\n          margin: 0;\n        }\n\n        .headline-accent {\n          color: #16a34a;\n        }\n\n        .hero-sub {\n          font-size: 15px;\n          line-height: 1.6;\n          color: #475569;\n          max-width: 480px;\n          margin: 0;\n        }\n\n        .hero-ctas {\n          display: flex;\n          gap: 12px;\n          flex-wrap: wrap;\n        }\n\n        .btn-primary {\n          display: inline-flex;\n          align-items: center;\n          gap: 8px;\n          background: #16a34a;\n          color: #fff;\n          text-decoration: none;\n          font-size: 14px;\n          font-weight: 600;\n          padding: 12px 24px;\n          border-radius: 8px;\n          transition: all 0.2s ease;\n          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.15);\n        }\n        \n        .btn-primary:hover {\n          background: #15803d;\n          transform: translateY(-1px);\n          box-shadow: 0 6px 16px rgba(22, 163, 74, 0.25);\n        }\n\n        .btn-outline {\n          display: inline-flex;\n          align-items: center;\n          gap: 8px;\n          background: #ffffff;\n          color: #1e293b;\n          text-decoration: none;\n          font-size: 14px;\n          font-weight: 600;\n          padding: 11px 22px;\n          border-radius: 8px;\n          border: 1.5px solid #cbd5e1;\n          transition: all 0.2s ease;\n        }\n        \n        .btn-outline:hover {\n          border-color: #16a34a;\n          color: #16a34a;\n          background: #f0fdf4;\n        }\n\n        .hero-stats {\n          display: flex;\n          gap: 2.5rem;\n          padding-top: 1.5rem;\n          border-top: 1px solid #e2e8f0;\n          width: fit-content;\n        }\n\n        .stat {\n          display: flex;\n          flex-direction: column;\n        }\n\n        .stat-num {\n          font-size: 1.5rem;\n          font-weight: 800;\n          color: #0f172a;\n          line-height: 1.2;\n        }\n\n        .stat-label {\n          font-size: 12px;\n          color: #64748b;\n          font-weight: 500;\n        }\n\n        /* ── RIGHT SIDE COMPONENT PROTECTION ── */\n        .hero-right {\n          display: flex;\n          flex-direction: column;\n          gap: 20px;\n          min-width: 0; /* Important container dynamic fallback */\n          width: 100%;\n        }\n\n        /* Reconstructed frame containment box */\n        .hero-image-container {\n          position: relative;\n          border-radius: 16px;\n          overflow: hidden;\n          background: #ffffff;\n          border: 1px solid #e2e8f0;\n          width: 100%;\n          max-width: 480px; /* Constrains frame bounding limits */\n          aspect-ratio: 4 / 3;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.02);\n          margin: 0 auto;\n        }\n\n        /* Forces your high-resolution original image asset to fit bounds without breaking */\n        .img-main {\n          width: 80%;\n          height: 80%;\n          object-fit: contain;\n          max-height: 100%;\n          max-width: 100%;\n        }\n\n        .img-badge {\n          position: absolute;\n          bottom: 14px;\n          left: 14px;\n          background: #ffffff;\n          border: 1px solid #bbf7d0;\n          border-radius: 100px;\n          padding: 6px 12px;\n          font-size: 11px;\n          font-weight: 600;\n          color: #15803d;\n          display: flex;\n          align-items: center;\n          gap: 6px;\n          box-shadow: 0 4px 12px rgba(0,0,0,0.04);\n        }\n\n        .services-card {\n          background: #ffffff;\n          border: 1px solid #e2e8f0;\n          border-radius: 16px;\n          padding: 18px 16px;\n          display: flex;\n          flex-direction: column;\n          gap: 12px;\n          overflow: hidden;\n          max-width: 480px;\n          width: 100%;\n          margin: 0 auto;\n          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.02);\n        }\n\n        .services-label {\n          font-size: 11px;\n          font-weight: 700;\n          letter-spacing: 0.05em;\n          text-transform: uppercase;\n          color: #64748b;\n          margin: 0 0 2px;\n        }\n\n        /* Infinite Ticker System Track Masking */\n        .ticker-track {\n          overflow: hidden;\n          width: 100%;\n          mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent);\n          -webkit-mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent);\n        }\n\n        .ticker-inner {\n          display: flex;\n          gap: 8px;\n          width: max-content;\n        }\n\n        .ticker-ltr { animation: scrollLtr 25s linear infinite; }\n        .ticker-rtl { animation: scrollRtl 25s linear infinite; }\n\n        @keyframes scrollLtr {\n          from { transform: translateX(0); }\n          to   { transform: translateX(-50%); }\n        }\n\n        @keyframes scrollRtl {\n          from { transform: translateX(-50%); }\n          to   { transform: translateX(0); }\n        }\n\n        .ticker-chip {\n          display: inline-flex;\n          align-items: center;\n          gap: 6px;\n          background: #f8fafc;\n          border: 1px solid #e2e8f0;\n          border-radius: 100px;\n          padding: 6px 12px;\n          font-size: 12px;\n          font-weight: 500;\n          color: #334155;\n          white-space: nowrap;\n          flex-shrink: 0;\n        }\n\n        .ticker-chip img {\n          border-radius: 2px;\n        }\n\n        /* ── RESPONSIVE VIEWPORT BREAKPOINTS ── */\n        @media (max-width: 968px) {\n          .hero-section {\n            padding: 4rem 0;\n            min-height: auto;\n          }\n          \n          .hero-inner {\n            grid-template-columns: 1fr;\n            gap: 3rem;\n          }\n\n          .hero-right {\n            order: -1; /* Repositions graphical logo element above text layout on mobile phones */\n          }\n\n          .hero-headline {\n            font-size: 2.4rem;\n          }\n        }\n      "
              }
            </style>
          </section>
          <section className="relative py-16 md:py-24 bg-stone-50 overflow-hidden">
            <div
              className="absolute inset-0 opacity-40 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgb(214, 211, 205) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            ></div>
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
            <div className="absolute bottom-0 -left-24 w-72 h-72 bg-amber-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            <div className="relative max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-green-700 uppercase mb-4">
                  <span>{"Accredited"}</span>
                  <span className="w-1 h-1 rounded-full bg-green-400"></span>
                  <span>{"Hands-on"}</span>
                  <span className="w-1 h-1 rounded-full bg-green-400"></span>
                  <span>{"Career-focused"}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  {"Why Choose "}
                  <span className="text-green-600">{"Pocomat Institute"}</span>
                  {"?"}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {
                    "We provide comprehensive training programs designed to help you achieve your professional goals"
                  }
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-colors duration-300 bg-green-50 group-hover:bg-green-600">
                    <ReferenceIcon name="ab8cb6e6ac6e73" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Expert Instructors"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Learn from industry professionals with years of real-world experience"
                    }
                  </p>
                </div>
                <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-colors duration-300 bg-sky-50 group-hover:bg-sky-600">
                    <ReferenceIcon name="a590615781278b" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Small Class Size"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Personalized attention and one-on-one mentoring for every student"
                    }
                  </p>
                </div>
                <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-colors duration-300 bg-amber-50 group-hover:bg-amber-600">
                    <ReferenceIcon name="cd9bcf738148c0" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Hands-on Learning"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Practical projects and real-world scenarios that build skills employers actually look for"
                    }
                  </p>
                </div>
                <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-colors duration-300 bg-violet-50 group-hover:bg-violet-600">
                    <ReferenceIcon name="dbf5e6948c1ff1" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Certifications"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Industry-recognized credentials awarded on successful completion"
                    }
                  </p>
                </div>
                <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-colors duration-300 bg-cyan-50 group-hover:bg-cyan-600">
                    <ReferenceIcon name="4921af6c7a3417" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Modern Computer Labs"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "High-performance systems and up-to-date software for hands-on practical training"
                    }
                  </p>
                </div>
                <div className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-colors duration-300 bg-rose-50 group-hover:bg-rose-600">
                    <ReferenceIcon name="db43c4c6539c60" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Flexible Schedules"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Morning and evening batches designed to fit around your work and study routine"
                    }
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-8">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {"What you get"}
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-600">
                        <ReferenceIcon name="d8608021c3e5f6" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Lifetime access to course materials"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-sky-600">
                        <ReferenceIcon name="0ad0d4d9e2273b" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Job placement assistance"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-amber-500">
                        <ReferenceIcon name="49b322f88dc2f9" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"24/7 student support"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-violet-600">
                        <ReferenceIcon name="a859f84ca109b0" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Private community access"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-3 relative bg-green-900 rounded-2xl p-8 md:p-10 flex flex-col justify-center overflow-hidden">
                  <div
                    className="absolute -top-6 -right-6 w-32 h-32 opacity-90"
                    aria-hidden="true"
                  >
                    <ReferenceIcon name="76d3a76b57a249" />
                  </div>
                  <p className="text-green-300 text-sm font-semibold tracking-widest uppercase mb-3">
                    {"Trusted by thousands"}
                  </p>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-5xl md:text-6xl font-extrabold text-white">
                      {"10,000+"}
                    </span>
                    <span className="text-green-200 font-medium">
                      {"graduates"}
                    </span>
                  </div>
                  <p className="text-green-100 mb-8 leading-relaxed max-w-md">
                    {
                      "Students who completed our programs are now building careers across the industry. Read their stories and see where training can take you."
                    }
                  </p>
                  <Button
                    className="bg-amber-400 hover:bg-amber-300 text-green-900 font-bold py-3 px-6 rounded-lg w-fit transition-colors duration-300"
                    onClick={() => navigate("/computeracademy-enroll")}
                  >
                    {"Book Appointment"}
                  </Button>
                </div>
              </div>
            </div>
          </section>
          <section className="relative py-20 md:py-28 bg-[#fafbfc] overflow-hidden border-t border-slate-100">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.35]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            ></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4">
              <div className="text-center mb-16 md:mb-20">
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                  {"Trending Training "}
                  <span className="text-green-600">{"Tracks"}</span>
                </h2>
                <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-medium">
                  {
                    "Acquire industry-ready expertise with our top-tier, highly acclaimed training programs."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      alt="LokSewa Computer Course course cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src="/assets/reference/9c55f3e23c94e6.jpg"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                        {"Public Service Exam"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                      {"LokSewa Computer Course"}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                      {
                        "Master LokSewa structural skill tests: deep focus on speed typing mechanics, advanced MS Word formatting matrices, Excel computation, and operating systems."
                      }
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                      <ReferenceIcon name="511764e2b079fc" />
                      <span>{"Intensive Track"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="7ce206a5113d94" />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {"4.9 "}
                        <span className="text-slate-400 font-normal">
                          {"(342)"}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                      <ReferenceIcon name="7b46d8874073ba" />
                      <span>{"1,250 active students"}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Exam Ready Package"}
                      </span>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                        aria-label="View full details for LokSewa Computer Course"
                        onClick={() =>
                          navigate("/computeracademy-course/loksewa-computer")
                        }
                      >
                        <span>{"Syllabus"}</span>
                        <ReferenceIcon name="74e863eceb33f7" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      alt="Professional Computer Course course cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src="/assets/reference/065d1b8851ef58.jpg"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                        {"Office Automation"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                      {"Professional Computer Course"}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                      {
                        "Master typing (English/Nepali), Windows, MS Office Package (Word, Excel, PowerPoint), Email, Internet, and project work."
                      }
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                      <ReferenceIcon name="511764e2b079fc" />
                      <span>{"3 Months"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="7ce206a5113d94" />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {"4.9 "}
                        <span className="text-slate-400 font-normal">
                          {"(245)"}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                      <ReferenceIcon name="7b46d8874073ba" />
                      <span>{"1,450 active students"}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                        aria-label="View full details for Professional Computer Course"
                        onClick={() =>
                          navigate(
                            "/computeracademy-course/professional-computer",
                          )
                        }
                      >
                        <span>{"Syllabus"}</span>
                        <ReferenceIcon name="74e863eceb33f7" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      alt="Diploma In Computer course cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src="/assets/reference/12650ab0ebc7f4.jpg"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                        {"Applications & Tools"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                      {"Diploma In Computer"}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                      {
                        "Comprehensive application training including Adobe Photoshop, Macromedia Freehand, Adobe Pagemaker, MS Access, and HTML basics."
                      }
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                      <ReferenceIcon name="511764e2b079fc" />
                      <span>{"3 Months"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="7ce206a5113d94" />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {"4.8 "}
                        <span className="text-slate-400 font-normal">
                          {"(189)"}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                      <ReferenceIcon name="7b46d8874073ba" />
                      <span>{"1,120 active students"}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                        aria-label="View full details for Diploma In Computer"
                        onClick={() =>
                          navigate("/computeracademy-course/diploma-computer")
                        }
                      >
                        <span>{"Syllabus"}</span>
                        <ReferenceIcon name="74e863eceb33f7" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="relative py-20 md:py-28 bg-[#fafbfc] overflow-hidden border-t border-slate-100">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.35]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            ></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider">
                    {"Who We Are"}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
                    {"Building Your "}
                    <span className="text-green-600">
                      {"Digital Future"}
                    </span>{" "}
                    <br />
                    {"With Complete Confidence."}
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base font-medium">
                    {
                      "At Pocomat, we focus intensely on skill development, career growth, and lifelong learning. Our students are positioned at the center of everything we do, and their achievements reflect our absolute dedication."
                    }
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600 text-lg font-bold mb-4">
                        <ReferenceIcon name="c0eac867f7b15b" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {"Our Mission"}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {
                          "To deliver quality computer education that is practical, affordable, and accessible to everyone, empowering learners to apply technical knowledge effectively."
                        }
                      </p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 text-lg font-bold mb-4">
                        <ReferenceIcon name="3fb9a34ea30c5f" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">
                        {"Our Vision"}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {
                          "To be recognized as a leading IT training institute in Pokhara and beyond, producing highly skilled individuals who contribute meaningfully to Nepal’s digital landscape."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 relative">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 overflow-hidden rounded-2xl border border-slate-200 shadow-md h-52 bg-slate-100">
                      <img
                        alt="Pocomat Computer Lab Facility"
                        className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                        src="/assets/reference/e64a9d35a0cb8f.jpg"
                      />
                    </div>
                    <div className="col-span-8 overflow-hidden rounded-2xl border border-slate-200 shadow-md h-40 bg-slate-100">
                      <img
                        alt="Pocomat Student Community Group"
                        className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                        src="/assets/reference/b59443fc9588f3.jpg"
                      />
                    </div>
                    <div className="col-span-4 bg-white rounded-2xl border border-slate-200 shadow-md p-4 flex items-center justify-center h-40">
                      <img
                        alt="Pocomat Official Branding Identity Logo"
                        className="w-full h-full object-contain"
                        src="/assets/reference/ef7d7354fbc9a5.jpg"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200/80 p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight">
                    {"What We Offer"}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {
                      "Pocomat provides a wide variety of specialized training programs, from basic fundamental computer literacy to highly complex advanced enterprise workflows."
                    }
                  </p>
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                      <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                        <ReferenceIcon name="0a36d6c938ba67" />
                      </div>
                      <span>
                        {"Basic Computer Applications (MS Office, Internet)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                      <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                        <ReferenceIcon name="aef3309440688e" />
                      </div>
                      <span>
                        {"Programming & Databases (C, C++, Java, SQL)"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                      <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                        <ReferenceIcon name="71533ba3d97475" />
                      </div>
                      <span>
                        {"Web Design, Development & Graphic Multimedia"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                      <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                        <ReferenceIcon name="f8fd657ca1910a" />
                      </div>
                      <span>
                        {"Networking, Hardware & Custom Corporate Training"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 pt-8 lg:pt-0 lg:pl-8">
                  <div className="flex gap-3 items-start">
                    <ReferenceIcon name="c361306ea20b4a" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">
                        {"Experienced Faculty"}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {
                          "Trainers are highly qualified with both academic expertise and deep industry experience."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <ReferenceIcon name="c361306ea20b4a" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">
                        {"Practical Approach"}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {
                          "Hands-on learning environments reinforced by real-world projects and active case studies."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <ReferenceIcon name="c361306ea20b4a" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">
                        {"Modern Facilities"}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {
                          "Equipped computer labs featuring updated hardware setups and software resources."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <ReferenceIcon name="c361306ea20b4a" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">
                        {"Student-Centered"}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {
                          "Flexible class schedules, personalized one-on-one attention, and continuous support."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="relative py-20 md:py-28 bg-[#fafbfc] overflow-hidden border-t border-slate-100">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.35]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            ></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4">
              <div className="text-center mb-16 md:mb-20">
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                  {"Essential & Creative "}
                  <span className="text-green-600">{"Modules"}</span>
                </h2>
                <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-medium">
                  {
                    "Build a bulletproof foundation in office productivity tools, administrative systems, and digital graphic design layouts."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      alt="Accounting Courses course cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src="/assets/reference/3c2c046aaef49a.jpg"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                        {"Financial Tech"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                      {"Accounting Courses"}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                      {
                        "Strong foundation in accounting principles with practical exercises. Covers business accounting, taxation, Tally, MS Excel, and modern accounting software."
                      }
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                      <ReferenceIcon name="511764e2b079fc" />
                      <span>{"Comprehensive Track"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="7ce206a5113d94" />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {"4.8 "}
                        <span className="text-slate-400 font-normal">
                          {"(156)"}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                      <ReferenceIcon name="7b46d8874073ba" />
                      <span>{"780 active students"}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact for Pricing"}
                      </span>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                        aria-label="View details for Accounting Courses"
                        onClick={() =>
                          navigate("/computeracademy-course/accounting-courses")
                        }
                      >
                        <span>{"Syllabus"}</span>
                        <ReferenceIcon name="74e863eceb33f7" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      alt="Special Office Reception course cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src="/assets/reference/bb114674066e51.jpg"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                        {"Administrative Support"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                      {"Special Office Reception"}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                      {
                        "Gain practical skills for front-desk success: professional printing, photocopying, high-speed scanning, and document mailing setups."
                      }
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                      <ReferenceIcon name="511764e2b079fc" />
                      <span>{"1 Week"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="7ce206a5113d94" />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {"4.7 "}
                        <span className="text-slate-400 font-normal">
                          {"(95)"}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                      <ReferenceIcon name="7b46d8874073ba" />
                      <span>{"420 active students"}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                        aria-label="View details for Special Office Reception"
                        onClick={() =>
                          navigate("/computeracademy-course/office-reception")
                        }
                      >
                        <span>{"Syllabus"}</span>
                        <ReferenceIcon name="74e863eceb33f7" />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                  <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                    <img
                      alt="Database Management course cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      src="/assets/reference/7d53ac95a36440.jpg"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                        {"Data Infrastructure"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                      {"Database Management"}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                      {
                        "Master database design, management and optimization. Learn to store, organize, and manage data efficiently with SQL and MS Access."
                      }
                    </p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                      <ReferenceIcon name="511764e2b079fc" />
                      <span>{"3 Months"}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="c0efed21cf4ea5" />
                        <ReferenceIcon name="7ce206a5113d94" />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {"4.7 "}
                        <span className="text-slate-400 font-normal">
                          {"(112)"}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                      <ReferenceIcon name="7b46d8874073ba" />
                      <span>{"560 active students"}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                      <Button
                        className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                        aria-label="View details for Database Management"
                        onClick={() =>
                          navigate(
                            "/computeracademy-course/database-management",
                          )
                        }
                      >
                        <span>{"Syllabus"}</span>
                        <ReferenceIcon name="74e863eceb33f7" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="relative py-20 md:py-28 bg-gradient-to-br from-emerald-700 via-green-800 to-emerald-950 text-white overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.06]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgb(255, 255, 255) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            ></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="flex flex-col">
                  <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight">
                    {"Ready to Transform "}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                      {"Your Professional Future?"}
                    </span>
                  </h2>
                  <p className="text-base md:text-lg text-emerald-100/90 mb-8 leading-relaxed font-medium max-w-xl">
                    {
                      "Join thousands of successful graduates who have accelerated their tech, language, and professional careers at Pokhara's premier learning hub."
                    }
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                    <Button
                      className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-orange-950/20 transform hover:-translate-y-0.5"
                      onClick={() => navigate("/computeracademy-enroll")}
                    >
                      {"Enroll Now "}
                      <ReferenceIcon name="b44d64d2909e87" />
                    </Button>
                    <Button
                      className="w-full sm:w-auto bg-white/10 hover:bg-white text-white hover:text-emerald-900 font-bold py-3.5 px-8 rounded-xl border border-white/20 hover:border-white transition-all duration-200"
                      onClick={() => navigate("/computeracademy-enroll")}
                    >
                      {"Schedule a Demo"}
                    </Button>
                  </div>
                  <div className="space-y-3.5 pt-6 border-t border-emerald-600/50 text-emerald-100/90 font-medium text-sm">
                    <a
                      href="tel:9856068260"
                      className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                    >
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                        <ReferenceIcon name="4b279a05dedca0" />
                      </div>
                      <span>{"9856068260"}</span>
                    </a>
                    <a
                      href="tel:+9779827161010"
                      className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                    >
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                        <ReferenceIcon name="4b279a05dedca0" />
                      </div>
                      <span>{"+977 982-7161010"}</span>
                    </a>
                    <a
                      href="mailto:info@pocomat.com"
                      className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                    >
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                        <ReferenceIcon name="67a41c18fabca0" />
                      </div>
                      <span>{"info@pocomat.com"}</span>
                    </a>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                        <ReferenceIcon name="2d30a0757d69eb" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 tracking-wide">
                          {"Flexible Schedules"}
                        </h3>
                        <p className="text-sm text-emerald-100/80 leading-relaxed">
                          {
                            "Balance study with work. Attend morning, evening, or interactive weekend training modules built around your calendar."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                        <ReferenceIcon name="56411ea1d718c6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 tracking-wide">
                          {"Career Placement Guidance"}
                        </h3>
                        <p className="text-sm text-emerald-100/80 leading-relaxed">
                          {
                            "Tap into localized corporate connections, dynamic resume restructuring, and dedicated job market placement tracks."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                        <ReferenceIcon name="15153a508f36d5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 tracking-wide">
                          {"Transparent & Honest Pricing"}
                        </h3>
                        <p className="text-sm text-emerald-100/80 leading-relaxed">
                          {
                            "Maximize educational value. Enjoy competitive, upfront program pricing plans completely free from hidden structural fees."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <ManagedCollection
            section="academy"
            kind="testimonials"
            inline
            fallback={
              <section className="relative py-20 md:py-28 overflow-hidden">
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.25]"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                ></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                  <div className="text-center mb-16 md:mb-20">
                    <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-3">
                      {"Real Student Impact"}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                      {"Success "}
                      <span className="text-green-600">{"Stories"}</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                      {
                        "Hear directly from the ambitious graduates who turned their training pathways into successful long-term careers."
                      }
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-16 text-center max-w-lg mx-auto">
                    <p className="text-slate-500 font-medium">
                      {"No success stories yet. Check back soon!"}
                    </p>
                  </div>
                  <div className="text-center mt-16 md:mt-20">
                    <Button
                      className="bg-slate-950 hover:bg-green-600 text-white font-bold text-sm py-4 px-8 rounded-xl transition-all duration-200 shadow-lg shadow-slate-950/[0.04] hover:shadow-green-600/10 tracking-wide transform hover:-translate-y-0.5"
                      onClick={() => navigate("/computeracademy-enroll")}
                    >
                      {"Begin Your Career Transformation"}
                    </Button>
                  </div>
                </div>
                <style>
                  {
                    "\n        @keyframes fadeSlideIn {\n          from { opacity: 0; transform: translateY(20px); }\n          to   { opacity: 1; transform: translateY(0); }\n        }\n      "
                  }
                </style>
              </section>
            }
          />
          <section className="relative py-20 md:py-28 bg-[#f8fafc] overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.25]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            ></div>
            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8">
              <div className="text-center mb-12 md:mb-16">
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-3">
                  {"Got Questions?"}
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                  {"Frequently Asked "}
                  <span className="text-green-600">{"Questions"}</span>
                </h2>
                <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                  {
                    "Find answers to common questions about our courses, enrollment, fees, and more."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <FaqItem
                  key="8e786b49f6ae9d"
                  question="What courses does Pocomat Computer Academy offer?"
                  answer="We offer a variety of courses including Professional Computer Course, Diploma in Computer Application, Accounting Courses, Database Management, LokSewa Computer Course, and Special Office Reception training."
                />
                <FaqItem
                  key="cb95f064176f6f"
                  question="How long are the courses?"
                  answer="Course durations vary by program. Short-term courses run 3-6 months, while diploma programs may take 12-24 months. Detailed timelines are provided during enrollment."
                />
                <FaqItem
                  key="36352ecce0edef"
                  question="What are the eligibility criteria?"
                  answer="Eligibility depends on the course. Basic computer courses require at least SEE completion, while advanced programs may require +2 or equivalent. Contact us for specific requirements."
                />
                <FaqItem
                  key="d953d29748859f"
                  question="Do you provide certificates after completion?"
                  answer="Yes, we provide recognized certificates upon successful completion of any course. Our certificates are valued by employers and educational institutions."
                />
                <FaqItem
                  key="ba61b57c41b893"
                  question="What is the fee structure?"
                  answer="Fee structures vary by course and duration. We offer competitive pricing with flexible payment options. Visit us or contact our office for detailed fee information."
                />
                <FaqItem
                  key="6eabd004781e35"
                  question="Do you offer practical training?"
                  answer="Absolutely! Our curriculum emphasizes hands-on practical training with real-world projects, ensuring students gain industry-relevant skills alongside theoretical knowledge."
                />
                <FaqItem
                  key="6891941cd8a682"
                  question="Can I join if I have no prior computer knowledge?"
                  answer="Yes, we have beginner-friendly courses designed for students with no prior experience. Our basic courses start from fundamentals and gradually build advanced skills."
                />
                <FaqItem
                  key="1dd377c908fd4f"
                  question="How do I enroll in a course?"
                  answer="You can enroll by visiting our campus, filling out the online enrollment form on our website, or contacting us via phone or email. Our team will guide you through the process."
                />
              </div>
            </div>
          </section>
          <section className="relative py-20 md:py-28 bg-white overflow-hidden border-t border-slate-100">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.35]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            ></div>
            <div className="relative z-10 max-w-7xl mx-auto px-4">
              <div className="text-center mb-16 md:mb-20">
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-3">
                  {"Visit Our Institute"}
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                  {"Our "}
                  <span className="text-green-600">{"Location"}</span>
                </h2>
                <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                  {
                    "Find us easily in the heart of Pokhara. Drop by our center for course counseling, admissions, or direct interactive queries."
                  }
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 transform transition-all duration-300">
                <div className="lg:col-span-4 p-8 md:p-10 bg-slate-50/60 border-b lg:border-b-0 lg:border-r border-slate-100 flex flex-col justify-center gap-8">
                  <div className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100/70 flex items-center justify-center text-green-600 shrink-0 shadow-sm transition-colors group-hover:bg-green-600 group-hover:text-white duration-300">
                      <ReferenceIcon name="0e8d8c5e661122" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 font-arial">
                        {"Location Address"}
                      </h4>
                      <p className="text-slate-800 font-extrabold text-base leading-snug">
                        {"Pocomat Computer"}
                      </p>
                      <p className="text-slate-500 font-medium text-sm mt-0.5">
                        {"Computer & Management Training Pvt. Ltd."}
                        <br />
                        {"Tika Bhawan, Second Floor"}
                        <br />
                        {"Mahendrapool, Pokhara, Nepal"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100/70 flex items-center justify-center text-green-600 shrink-0 shadow-sm transition-colors group-hover:bg-green-600 group-hover:text-white duration-300">
                      <ReferenceIcon name="fad5b20f1a278c" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 font-arial">
                        {"Office Hours"}
                      </h4>
                      <p className="text-slate-800 font-extrabold text-base leading-snug">
                        {"Sunday – Friday"}
                      </p>
                      <p className="text-green-600 font-bold text-sm mt-0.5">
                        {"7:00 AM – 5:00 PM"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100/70 flex items-center justify-center text-green-600 shrink-0 shadow-sm transition-colors group-hover:bg-green-600 group-hover:text-white duration-300">
                      <ReferenceIcon name="4c373e789f1bda" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 font-arial">
                        {"Get In Touch"}
                      </h4>
                      <p className="text-slate-800 font-extrabold text-base leading-snug">
                        {"Inquiries & Admissions"}
                      </p>
                      <p className="text-slate-500 font-medium text-sm mt-0.5 hover:text-green-600 transition-colors">
                        <a href="tel:9856068260">{"9856068260"}</a>
                      </p>
                      <p className="text-slate-500 font-medium text-sm mt-0.5 hover:text-green-600 transition-colors">
                        <a href="tel:+9779827161010">{"+977 982-7161010"}</a>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8 w-full h-[380px] md:h-[480px] relative bg-slate-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.4862549853574!2d83.98867997552784!3d28.222917275890964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995951b639e3b89%3A0x4ce7e74684da5758!2sPocomat%20Education%20Computer%20%26%20Management%20Training%20Pvt.%20Ltc.!5e0!3m2!1sen!2snp!4v1781514161062!5m2!1sen!2snp"
                    className="absolute inset-0 w-full h-full border-0 m-0 p-0 hover:contrast-[105%] transition-all duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Pocomat Pokhara Location Map Center"
                  ></iframe>
                </div>
              </div>
            </div>
          </section>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
