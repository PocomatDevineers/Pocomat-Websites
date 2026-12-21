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
export default function Full_abroad_home() {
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
                    alt="Pocomat Abroad Logo"
                    className="hero-logo"
                    src="/assets/reference/e2633c79292ed4.jpg"
                  />
                  <div className="hero-logo-text">
                    <span className="hero-logo-name">{"POCOMAT"}</span>
                    <span className="hero-logo-sub">
                      {"Pocomat Education Network Pvt. Ltd"}
                    </span>
                  </div>
                </div>
                <p className="hero-eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true"></span>
                  {"Mahendrapool-9, Pokhara"}
                </p>
                <h1 className="hero-headline">
                  {"Study Abroad"}
                  <br />
                  <span className="headline-accent">
                    {"Travel. Learn. Grow."}
                  </span>
                </h1>
                <p className="hero-sub">
                  {
                    "Pokhara's premium consultancy for global education. Expert visa guidance, top-tier test preparation, and reliable career counseling under one roof."
                  }
                </p>
                <div className="hero-ctas">
                  <Button
                    className="btn-primary"
                    onClick={() => openModal("Book Consultation")}
                  >
                    {"Book Consultation"}
                    <ReferenceIcon name="9650822d354df5" />
                  </Button>
                  <a href="tel:9856013470" className="btn-outline">
                    <ReferenceIcon name="f4a05c15168719" />
                    {"9856013470"}
                  </a>
                  <a href="tel:061-584695" className="btn-outline">
                    <ReferenceIcon name="f4a05c15168719" />
                    {"061 - 584695"}
                  </a>
                  <a href="tel:+9779806642150" className="btn-outline">
                    <ReferenceIcon name="f4a05c15168719" />
                    {"+977 9806642150"}
                  </a>
                </div>
                <div className="hero-stats">
                  <div className="stat">
                    <span className="stat-num">{"500+"}</span>
                    <span className="stat-label">{"Visa Approvals"}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-num">{"7.5+"}</span>
                    <span className="stat-label">{"Avg IELTS Band"}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-num">{"15+"}</span>
                    <span className="stat-label">{"Destinations"}</span>
                  </div>
                </div>
              </div>
              <div className="hero-right">
                <div className="hero-image-container">
                  <img
                    alt="Pocomat Study Abroad Showcase"
                    className="img-main"
                    src="/assets/reference/e2633c79292ed4.jpg"
                  />
                  <div className="img-badge">
                    <span className="badge-icon">{"✈️"}</span>
                    <span>{"Intake 2026 / 2027 Open"}</span>
                  </div>
                </div>
                <div className="services-card">
                  <p className="services-label">
                    {"Language & Test Preparation"}
                  </p>
                  <div className="ticker-track">
                    <div className="ticker-inner ticker-ltr">
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/3edbec526bd692.png"
                        />
                        {"IELTS Preparation"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/fb4b28e53d9893.png"
                        />
                        {"PTE Academic"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/fe5ce8705dc08d.png"
                        />
                        {"TOEFL iBT"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/fe5ce8705dc08d.png"
                        />
                        {"GRE Prep"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cd6918d5105071.png"
                        />
                        {"NAT / JLPT (Japan)"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="https://www.google.com/s2/favicons?domain=jpf.go.jp&sz=16"
                        />
                        {"JFT-Basic"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cdd94965983555.png"
                        />
                        {"General English"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/3edbec526bd692.png"
                        />
                        {"IELTS Preparation"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/fb4b28e53d9893.png"
                        />
                        {"PTE Academic"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/fe5ce8705dc08d.png"
                        />
                        {"TOEFL iBT"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/fe5ce8705dc08d.png"
                        />
                        {"GRE Prep"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cd6918d5105071.png"
                        />
                        {"NAT / JLPT (Japan)"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="https://www.google.com/s2/favicons?domain=jpf.go.jp&sz=16"
                        />
                        {"JFT-Basic"}
                      </span>
                      <span className="ticker-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/cdd94965983555.png"
                        />
                        {"General English"}
                      </span>
                    </div>
                  </div>
                  <p className="services-label" style={{ marginTop: "4px" }}>
                    {"Global Destinations"}
                  </p>
                  <div className="ticker-track">
                    <div className="ticker-inner ticker-rtl">
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/72d308af6515c1.png"
                        />
                        {"United States"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/e622f02e095e60.png"
                        />
                        {"Canada"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/6d97eb3e2c0900.png"
                        />
                        {"Australia"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/f766d7738b6a06.png"
                        />
                        {"United Kingdom"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/9906e6e9fdf2f0.png"
                        />
                        {"Japan"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="https://www.google.com/s2/favicons?domain=govt.nz&sz=16"
                        />
                        {"New Zealand"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/e220325e5d1a50.png"
                        />
                        {"Europe"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/72d308af6515c1.png"
                        />
                        {"United States"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/e622f02e095e60.png"
                        />
                        {"Canada"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/6d97eb3e2c0900.png"
                        />
                        {"Australia"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/f766d7738b6a06.png"
                        />
                        {"United Kingdom"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/9906e6e9fdf2f0.png"
                        />
                        {"Japan"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="https://www.google.com/s2/favicons?domain=govt.nz&sz=16"
                        />
                        {"New Zealand"}
                      </span>
                      <span className="ticker-chip country-chip">
                        <img
                          alt=""
                          width="14"
                          height="14"
                          aria-hidden="true"
                          src="/assets/reference/e220325e5d1a50.png"
                        />
                        {"Europe"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <style>
              {
                "\n        .hero-section {\n          position: relative;\n          min-height: calc(100vh - 70px);\n          background: #fafbfc;\n          display: flex;\n          align-items: center;\n          overflow: hidden;\n          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n          padding: 2rem 0;\n        }\n\n        .hero-grid {\n          position: absolute;\n          inset: 0;\n          background-image:\n            linear-gradient(rgba(22, 163, 74, 0.03) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(22, 163, 74, 0.03) 1px, transparent 1px);\n          background-size: 40px 40px;\n          pointer-events: none;\n        }\n\n        .hero-inner {\n          position: relative;\n          z-index: 2;\n          max-width: 1280px;\n          width: 100%;\n          margin: 0 auto;\n          padding: 0 16px;\n          display: grid;\n          grid-template-columns: 1.1fr 0.9fr;\n          gap: 4rem;\n          align-items: center;\n        }\n\n        .hero-left {\n          display: flex;\n          flex-direction: column;\n          gap: 1.5rem;\n          min-width: 0;\n        }\n\n        .hero-logo-wrap {\n          display: flex;\n          align-items: center;\n          gap: 10px;\n          background: #ffffff;\n          padding: 6px 14px 6px 6px;\n          border-radius: 30px;\n          width: fit-content;\n          border: 1px solid #e2e8f0;\n        }\n\n        .hero-logo {\n          width: 28px;\n          height: 28px;\n          object-fit: contain;\n          border-radius: 50%;\n        }\n\n        .hero-logo-text {\n          display: flex;\n          flex-direction: column;\n          line-height: 1.1;\n        }\n\n        .hero-logo-name {\n          font-size: 11px;\n          font-weight: 800;\n          letter-spacing: 1.5px;\n          color: #16a34a;\n        }\n\n        .hero-logo-sub {\n          font-size: 9px;\n          font-weight: 500;\n          color: #64748b;\n          white-space: nowrap;\n        }\n\n        .hero-eyebrow {\n          display: flex;\n          align-items: center;\n          gap: 8px;\n          font-size: 11px;\n          font-weight: 700;\n          letter-spacing: 1px;\n          color: #16a34a;\n          text-transform: uppercase;\n          margin: 0;\n        }\n\n        .eyebrow-dot {\n          width: 6px;\n          height: 6px;\n          border-radius: 50%;\n          background: #16a34a;\n          display: inline-block;\n          animation: blink 2s ease-in-out infinite;\n        }\n\n        @keyframes blink {\n          0%, 100% { opacity: 1; }\n          50%       { opacity: 0.4; }\n        }\n\n        .hero-headline {\n          font-size: clamp(2.3rem, 4.2vw, 3.5rem);\n          font-weight: 800;\n          line-height: 1.15;\n          letter-spacing: -0.02em;\n          color: #0f172a;\n          margin: 0;\n        }\n\n        .headline-accent {\n          color: #16a34a;\n        }\n\n        .hero-sub {\n          font-size: 15px;\n          line-height: 1.6;\n          color: #475569;\n          max-width: 480px;\n          margin: 0;\n        }\n\n        .hero-ctas {\n          display: flex;\n          gap: 12px;\n          flex-wrap: wrap;\n        }\n\n        .btn-primary {\n          display: inline-flex;\n          align-items: center;\n          gap: 8px;\n          background: #16a34a;\n          color: #fff;\n          text-decoration: none;\n          font-size: 14px;\n          font-weight: 600;\n          padding: 12px 24px;\n          border-radius: 8px;\n          transition: all 0.2s ease;\n          box-shadow: 0 4px 12px rgba(22, 163, 74, 0.15);\n        }\n        \n        .btn-primary:hover {\n          background: #15803d;\n          transform: translateY(-1px);\n          box-shadow: 0 6px 16px rgba(22, 163, 74, 0.25);\n        }\n\n        .btn-outline {\n          display: inline-flex;\n          align-items: center;\n          gap: 8px;\n          background: #ffffff;\n          color: #1e293b;\n          text-decoration: none;\n          font-size: 14px;\n          font-weight: 600;\n          padding: 11px 22px;\n          border-radius: 8px;\n          border: 1.5px solid #cbd5e1;\n          transition: all 0.2s ease;\n        }\n        \n        .btn-outline:hover {\n          border-color: #16a34a;\n          color: #16a34a;\n          background: #f0fdf4;\n        }\n\n        .hero-stats {\n          display: flex;\n          gap: 2.5rem;\n          padding-top: 1.5rem;\n          border-top: 1px solid #e2e8f0;\n          width: fit-content;\n        }\n\n        .stat {\n          display: flex;\n          flex-direction: column;\n        }\n\n        .stat-num {\n          font-size: 1.5rem;\n          font-weight: 800;\n          color: #0f172a;\n          line-height: 1.2;\n        }\n\n        .stat-label {\n          font-size: 12px;\n          color: #64748b;\n          font-weight: 500;\n        }\n\n        .hero-right {\n          display: flex;\n          flex-direction: column;\n          gap: 20px;\n          min-width: 0;\n          width: 100%;\n        }\n\n        .hero-image-container {\n          position: relative;\n          border-radius: 16px;\n          overflow: hidden;\n          background: #ffffff;\n          border: 1px solid #e2e8f0;\n          width: 100%;\n          max-width: 480px;\n          aspect-ratio: 4 / 3;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.02);\n          margin: 0 auto;\n        }\n\n        .img-main {\n          width: 85%;\n          height: 85%;\n          object-fit: contain;\n        }\n\n        .img-badge {\n          position: absolute;\n          bottom: 14px;\n          left: 14px;\n          background: #ffffff;\n          border: 1px solid #bbf7d0;\n          border-radius: 100px;\n          padding: 6px 12px;\n          font-size: 11px;\n          font-weight: 600;\n          color: #15803d;\n          display: flex;\n          align-items: center;\n          gap: 6px;\n          box-shadow: 0 4px 12px rgba(0,0,0,0.04);\n        }\n\n        .services-card {\n          background: #ffffff;\n          border: 1px solid #e2e8f0;\n          border-radius: 16px;\n          padding: 18px 16px;\n          display: flex;\n          flex-direction: column;\n          gap: 12px;\n          overflow: hidden;\n          max-width: 480px;\n          width: 100%;\n          margin: 0 auto;\n          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.02);\n        }\n\n        .services-label {\n          font-size: 11px;\n          font-weight: 700;\n          letter-spacing: 0.05em;\n          text-transform: uppercase;\n          color: #64748b;\n          margin: 0 0 2px;\n        }\n\n        .ticker-track {\n          overflow: hidden;\n          width: 100%;\n          mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent);\n          -webkit-mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent);\n        }\n\n        .ticker-inner {\n          display: flex;\n          gap: 8px;\n          width: max-content;\n        }\n\n        .ticker-ltr { animation: scrollLtr 28s linear infinite; }\n        .ticker-rtl { animation: scrollRtl 28s linear infinite; }\n\n        @keyframes scrollLtr {\n          from { transform: translateX(0); }\n          to   { transform: translateX(-50%); }\n        }\n\n        @keyframes scrollRtl {\n          from { transform: translateX(-50%); }\n          to   { transform: translateX(0); }\n        }\n\n        .ticker-chip {\n          display: inline-flex;\n          align-items: center;\n          gap: 6px;\n          background: #f8fafc;\n          border: 1px solid #e2e8f0;\n          border-radius: 100px;\n          padding: 6px 12px;\n          font-size: 12px;\n          font-weight: 500;\n          color: #334155;\n          white-space: nowrap;\n          flex-shrink: 0;\n        }\n\n        .country-chip {\n          background: #f0fdf4;\n          border-color: #dcfce7;\n          color: #166534;\n          font-weight: 600;\n        }\n\n        .ticker-chip img {\n          border-radius: 2px;\n        }\n\n        @media (max-width: 968px) {\n          .hero-section {\n            padding: 4rem 0;\n            min-height: auto;\n          }\n          \n          .hero-inner {\n            grid-template-columns: 1fr;\n            gap: 3rem;\n          }\n\n          .hero-right {\n            order: -1;\n          }\n\n          .hero-headline {\n            font-size: 2.4rem;\n          }\n        }\n      "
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
                  <span>{"Global Gateway"}</span>
                  <span className="w-1 h-1 rounded-full bg-green-400"></span>
                  <span>{"Verified Consulting"}</span>
                  <span className="w-1 h-1 rounded-full bg-green-400"></span>
                  <span>{"Success Driven"}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  {"Why Choose "}
                  <span className="text-green-600">
                    {"Pocomat Education Network"}
                  </span>
                  {"?"}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {
                    "We provide verified, end-to-end guidance tracks optimized to make your overseas university aspirations smooth and accessible."
                  }
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-green-50 group-hover:bg-green-600">
                      <ReferenceIcon name="aa362d5c88e01c" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                      {"Career Counseling"}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                      {
                        "When students visit us, we engage in tailored conversation, mentoring, and counseling based on their interest and ability."
                      }
                    </p>
                  </div>
                </div>
                <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-sky-50 group-hover:bg-sky-600">
                      <ReferenceIcon name="158adb0a0ca2c9" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                      {"Scholarship Guidance"}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                      {
                        "Planning to study abroad can bring financial anxiety. We step in to help you navigate and secure realistic scholarship options."
                      }
                    </p>
                  </div>
                </div>
                <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-violet-50 group-hover:bg-violet-600">
                      <ReferenceIcon name="f534dfcd49bc8d" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                      {"Finance Assistance"}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                      {
                        "We guide you through the process of arranging financial documentation, banking options, and fund verifications clearly."
                      }
                    </p>
                  </div>
                </div>
                <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-rose-50 group-hover:bg-rose-600">
                      <ReferenceIcon name="0a4c9621e34487" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                      {"Admission Guidance"}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                      {
                        "We guide students through application steps. We pay high attention to make your portfolio error-free and well-presented."
                      }
                    </p>
                  </div>
                </div>
                <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-green-50 group-hover:bg-green-600">
                      <ReferenceIcon name="a5ac51f899b716" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                      {"Visa Assistance"}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                      {
                        "We provide specialized counseling sessions detailing the latest visa rules, document checklists, and guidelines for destinations."
                      }
                    </p>
                  </div>
                </div>
                <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-teal-50 group-hover:bg-teal-600">
                      <ReferenceIcon name="c401f4e1eafca8" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                      {"Documentation Review"}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                      {
                        "A strict multi-point verification process for your statements of purpose, transcripts, and formal recommendation letters."
                      }
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-12">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {"Consulting Standards"}
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-600">
                        <ReferenceIcon name="99f87581617bee" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Customized career profiling"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-sky-600">
                        <ReferenceIcon name="9e1ba3a4aa3cbc" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Error-free application handling"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-amber-500">
                        <ReferenceIcon name="9dad7db66f53d6" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Decade-experienced test teachers"}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-violet-600">
                        <ReferenceIcon name="91ecb8bf6bad4b" />
                      </div>
                      <span className="text-gray-700 font-medium">
                        {"Direct university linkages"}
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
                    {"Pocomat Education Network"}
                  </p>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-5xl md:text-6xl font-extrabold text-white">
                      {"100%"}
                    </span>
                    <span className="text-green-200 font-medium">
                      {"Transparent Visa Guidance"}
                    </span>
                  </div>
                  <p className="text-green-100 mb-8 leading-relaxed max-w-md">
                    {
                      "Our seasoned consultants carefully organize documentation structures to maximize visa approval capabilities for global horizons."
                    }
                  </p>
                  <Button
                    className="bg-amber-400 hover:bg-amber-300 text-green-900 font-bold py-3 px-6 rounded-lg w-fit transition-colors duration-300"
                    onClick={() => navigate("/abroadstudy-enroll")}
                  >
                    {"Book Appointment Desk"}
                  </Button>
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
                    {"Ready to Begin "}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                      {"Your Global Education?"}
                    </span>
                  </h2>
                  <p className="text-base md:text-lg text-emerald-100/90 mb-8 leading-relaxed font-medium max-w-xl">
                    {
                      "Take the first step toward your international degree. Our certified migration experts and test preparation instructors are here to guide your visa roadmap."
                    }
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                    <Button
                      className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-orange-950/20 transform hover:-translate-y-0.5"
                      onClick={() => openModal("Book Consultation")}
                    >
                      {"Get In Touch "}
                      <ReferenceIcon name="b44d64d2909e87" />
                    </Button>
                    <Button
                      className="w-full sm:w-auto bg-white/10 hover:bg-white text-white hover:text-emerald-900 font-bold py-3.5 px-8 rounded-xl border border-white/20 hover:border-white transition-all duration-200"
                      onClick={() => openModal("Book Profile Assessment")}
                    >
                      {"Book Profile Assessment"}
                    </Button>
                  </div>
                  <div className="space-y-3.5 pt-6 border-t border-emerald-600/50 text-emerald-100/90 font-medium text-sm">
                    <a
                      href="tel:9856013470"
                      className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                    >
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                        <ReferenceIcon name="4b279a05dedca0" />
                      </div>
                      <span>{"9856013470"}</span>
                    </a>
                    <a
                      href="tel:061-584695"
                      className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                    >
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                        <ReferenceIcon name="4b279a05dedca0" />
                      </div>
                      <span>{"061 - 584695"}</span>
                    </a>
                    <a
                      href="tel:+9779806642150"
                      className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                    >
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                        <ReferenceIcon name="4b279a05dedca0" />
                      </div>
                      <span>{"+977 9806642150"}</span>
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
                        <ReferenceIcon name="e451a2d020e3fa" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 tracking-wide">
                          {"High Visa Success Framework"}
                        </h3>
                        <p className="text-sm text-emerald-100/80 leading-relaxed">
                          {
                            "Minimize risks with transparent profiling, structured financial validation files, and realistic embassy mock interview modules."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                        <ReferenceIcon name="1dd401c621aac8" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 tracking-wide">
                          {"Global University Linkages"}
                        </h3>
                        <p className="text-sm text-emerald-100/80 leading-relaxed">
                          {
                            "Apply confidently to accredited colleges and global universities across the USA, Australia, Canada, the UK, and Japan."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                        <ReferenceIcon name="3df693cb7b4170" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1 tracking-wide">
                          {"SOP & Portfolio Mentoring"}
                        </h3>
                        <p className="text-sm text-emerald-100/80 leading-relaxed">
                          {
                            "Receive direct strategic feedback on your Statements of Purpose, cover essays, and academic recommendation structures."
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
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
                    "Find immediate answers to common details regarding documentation, requirements, processing paths, and test preparation schedules."
                  }
                </p>
              </div>
              <div className="space-y-4">
                <FaqItem
                  key="9133f73d014ce7"
                  question="What services do you provide?"
                  answer="We offer complete support for students planning to study abroad — from university selection, application guidance, documentation, and visa assistance to interview preparation."
                />
                <FaqItem
                  key="02fcc834b95964"
                  question="Which countries do you assist for study abroad?"
                  answer="We specialize in processing applications for major global education hubs including the USA, Australia, Canada, the United Kingdom, and Japan, offering tailored guidance per country."
                />
                <FaqItem
                  key="dcd7cc64757fe4"
                  question="Want to know more about us?"
                  answer="We are a premier educational consultancy dedicated to bridging the gap between ambitious local students and international institutions, providing transparent, fee-honest advisory services."
                />
                <FaqItem
                  key="af9f91d56f0992"
                  question="Where are you located?"
                  answer="Our central office is conveniently located in Pokhara, easily accessible for walk-in consultations, physical document handovers, and interactive face-to-face mock interview practice."
                />
                <FaqItem
                  key="796cbf1012f8fd"
                  question="Do you provide IELTS or PTE preparation classes?"
                  answer="Yes, we run intensive preparation courses managed by high-scoring instructors. Students gain access to daily speaking evaluations, realistic lab simulations, and updated writing practice sets."
                />
                <FaqItem
                  key="e768fb6f124db8"
                  question="How much do counseling sessions cost?"
                  answer="Our initial profile assessment and expert career counseling sessions are entirely free of cost. We believe in understanding your academic potential before establishing a roadmap."
                />
                <FaqItem
                  key="f31c106dc6eb07"
                  question="Can you help me even if I haven't taken IELTS/PTE yet?"
                  answer="Absolutely! You can start university profiling and shortlist courses immediately. You can prepare for your proficiency tests alongside your documentation to save overall processing time."
                />
                <FaqItem
                  key="7b6bae7fd74cb5"
                  question="How do I book an appointment with a counselor?"
                  answer="You can click any 'Get In Touch' action button across our platform, fill out the simple contact form, or dial our direct helpline at 9856037306 to secure an immediate slot."
                />
                <FaqItem
                  key="938d6a3fbcb221"
                  question="How long does the application and visa process take?"
                  answer="Timeline parameters vary by destination, typically scaling between 2 to 6 months. USA university processing moves rapidly, while Australia or Canada require extensive upfront tracking."
                />
              </div>
            </div>
          </section>
          <ManagedCollection
            section="study"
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
                      {"Global Visa Success"}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                      <span className="text-green-600">{"Testimonials"}</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                      {
                        "Hear directly from our ambitious students who turned their global education and migration goals into real-world international achievements."
                      }
                    </p>
                  </div>
                  <div className="relative">
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 ease-in-out">
                        <div
                          className="bg-white rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow duration-300 p-6 flex flex-col"
                          style={{
                            animation:
                              "0.4s ease-out 0s 1 normal both running fadeSlideIn",
                          }}
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <img
                              alt="njgfsgfgfggsdf"
                              className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shrink-0"
                              src="/assets/reference/57eee0e8141ba9.png"
                            />
                            <div className="min-w-0">
                              <p className="font-bold text-slate-900 text-sm truncate">
                                {"njgfsgfgfggsdf"}
                              </p>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                {"Jun 24, 2026"}
                              </p>
                            </div>
                          </div>
                          <div className="mb-3">
                            <div className="flex items-center gap-0.5">
                              <ReferenceIcon name="1a2a9d03186c5c" />
                              <ReferenceIcon name="1a2a9d03186c5c" />
                              <ReferenceIcon name="1a2a9d03186c5c" />
                              <ReferenceIcon name="1a2a9d03186c5c" />
                              <ReferenceIcon name="1a2a9d03186c5c" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 font-semibold mb-2">
                            {"gsdsggdsd"}
                          </p>
                          <p className="text-sm text-slate-600 leading-relaxed line-clamp-4 flex-grow">
                            {"“gsag”"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center mt-16 md:mt-20">
                    <Button className="bg-slate-950 hover:bg-green-600 text-white font-bold text-sm py-4 px-8 rounded-xl transition-all duration-200 shadow-lg shadow-slate-950/[0.04] hover:shadow-green-600/10 tracking-wide transform hover:-translate-y-0.5">
                      {"Begin Your Global Flight Journey"}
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
                        <a href="tel:+9779806642150">{"+977 9806642150"}</a>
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
