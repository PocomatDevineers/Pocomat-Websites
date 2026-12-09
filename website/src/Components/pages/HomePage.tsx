import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { ManagedCollection } from "../../content/ContentProvider";
import { ReferenceIcon } from "../Common/Icon";
import { Button } from "../Common/Button";
import { ReferenceForm, Input, Textarea, Select } from "../Forms/RequestForm";
import { SubmitButton } from "../Forms/RequestForm";
import { FaqItem, FaqProvider } from "../Sections/FaqItem";
export default function HomePage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  return (
    <FaqProvider>
      <div className="w-full bg-white">
        <section className="devineers-hero-section">
          <div className="devineers-hero-grid" aria-hidden="true"></div>
          <div className="devineers-hero-inner">
            <div className="devineers-hero-left">
              <div className="devineers-logo-wrap">
                <img
                  alt="Web Devineers logo"
                  className="devineers-logo"
                  src="/assets/reference/83d967bcd38ac6.jpg"
                />
                <div className="devineers-logo-text">
                  <span className="devineers-logo-name">
                    {"POCOMAT DEVINEERS"}
                  </span>
                  <span className="devineers-logo-sub">
                    {"A Pocomat Group Company"}
                  </span>
                </div>
              </div>
              <p className="devineers-hero-eyebrow">
                <span
                  className="devineers-eyebrow-dot"
                  aria-hidden="true"
                ></span>
                {"Pokhara's Elite Tech Architects"}
              </p>
              <h1 className="devineers-hero-headline">
                {"We Build Next-Gen"}
                <br />
                <span className="devineers-headline-accent">
                  {"Digital Realities."}
                </span>
              </h1>
              <p className="devineers-hero-sub">
                {
                  "Transforming bold business ideas into high-performance web applications, bespoke software solutions, and captivating digital corporate branding."
                }
              </p>
              <div className="devineers-hero-ctas">
                <Link
                  className="devineers-btn-primary"
                  to="/pocomatdevineers-courses"
                >
                  {"View All Courses"}
                  <ReferenceIcon name="9650822d354df5" />
                </Link>
                <a href="tel:9856068260" className="devineers-btn-outline">
                  <ReferenceIcon name="f4a05c15168719" />
                  {"Let's Talk Tech"}
                </a>
              </div>
              <div className="devineers-hero-stats">
                <div className="devineers-stat">
                  <span className="devineers-stat-num">{"25+"}</span>
                  <span className="devineers-stat-label">
                    {"Projects Launched"}
                  </span>
                </div>
                <div className="devineers-stat">
                  <span className="devineers-stat-num">{"99%"}</span>
                  <span className="devineers-stat-label">{"Success Rate"}</span>
                </div>
                <div className="devineers-stat">
                  <span className="devineers-stat-num">{"100%"}</span>
                  <span className="devineers-stat-label">
                    {"Optimized Code"}
                  </span>
                </div>
              </div>
            </div>
            <div className="devineers-hero-right">
              <div className="devineers-image-container">
                <img
                  alt="Web Devineers Premium Showcase"
                  className="devineers-img-main"
                  src="/assets/reference/83d967bcd38ac6.jpg"
                />
                <div className="devineers-img-badge">
                  <span className="devineers-badge-icon">{"⚡"}</span>
                  <span>{"Available for 2026 Projects"}</span>
                </div>
              </div>
              <div className="devineers-services-card">
                <p className="devineers-services-label">
                  {"Our Core Stack & Services"}
                </p>
                <div className="devineers-ticker-track">
                  <div className="devineers-ticker-inner devineers-ticker-ltr">
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"Web Development"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/ca8778f5ed2bdc.png"
                      />
                      {"UI/UX Design"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/ca8778f5ed2bdc.png"
                      />
                      {"Graphic Design"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/8fb6e0a9f711e8.png"
                      />
                      {"SEO Optimization"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/89442dae042dd0.png"
                      />
                      {"Custom App Dev"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"E-Commerce Solutions"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"Web Development"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/ca8778f5ed2bdc.png"
                      />
                      {"UI/UX Design"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/ca8778f5ed2bdc.png"
                      />
                      {"Graphic Design"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/8fb6e0a9f711e8.png"
                      />
                      {"SEO Optimization"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/89442dae042dd0.png"
                      />
                      {"Custom App Dev"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"E-Commerce Solutions"}
                    </span>
                  </div>
                </div>
                <div className="devineers-ticker-track">
                  <div className="devineers-ticker-inner devineers-ticker-rtl">
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/d38a8c8c4c60ac.png"
                      />
                      {"React & Next.js"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/2a3522aff3f6c4.png"
                      />
                      {"Node.js APIs"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/3f9aaf39198118.png"
                      />
                      {"Cloud Architecture"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"Database Management"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"Digital Marketing"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"IT Consulting"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/d38a8c8c4c60ac.png"
                      />
                      {"React & Next.js"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/2a3522aff3f6c4.png"
                      />
                      {"Node.js APIs"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/3f9aaf39198118.png"
                      />
                      {"Cloud Architecture"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"Database Management"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"Digital Marketing"}
                    </span>
                    <span className="devineers-ticker-chip">
                      <img
                        alt=""
                        width="14"
                        height="14"
                        aria-hidden="true"
                        src="/assets/reference/7a6158c4c0e3e3.png"
                      />
                      {"IT Consulting"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <style>
            {
              "\n        .devineers-hero-section {\n          position: relative;\n          min-height: calc(100vh - 70px);\n          background: #ffffff;\n          display: flex;\n          align-items: center;\n          overflow: hidden;\n          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n          padding: 2rem 0;\n        }\n\n        .devineers-hero-grid {\n          position: absolute;\n          inset: 0;\n          background-image:\n            linear-gradient(rgba(22, 163, 74, 0.04) 1px, transparent 1px),\n            linear-gradient(90deg, rgba(22, 163, 74, 0.04) 1px, transparent 1px);\n          background-size: 44px 44px;\n          pointer-events: none;\n        }\n\n        .devineers-hero-inner {\n          position: relative;\n          z-index: 2;\n          max-width: 1280px;\n          width: 100%;\n          margin: 0 auto;\n          padding: 0 16px;\n          display: grid;\n          grid-template-columns: 1.1fr 0.9fr;\n          gap: 4rem;\n          align-items: center;\n        }\n\n        .devineers-hero-left {\n          display: flex;\n          flex-direction: column;\n          gap: 1.5rem;\n          min-width: 0;\n        }\n\n        .devineers-logo-wrap {\n          display: flex;\n          align-items: center;\n          gap: 10px;\n          background: #f8fafc;\n          padding: 6px 14px 6px 6px;\n          border-radius: 30px;\n          width: fit-content;\n          border: 1px solid #e2e8f0;\n        }\n\n        .devineers-logo {\n          width: 28px;\n          height: 28px;\n          object-fit: contain;\n        }\n\n        .devineers-logo-text {\n          display: flex;\n          flex-direction: column;\n          line-height: 1.1;\n        }\n\n        .devineers-logo-name {\n          font-size: 11px;\n          font-weight: 800;\n          letter-spacing: 1.5px;\n          color: #16a34a;\n        }\n\n        .devineers-logo-sub {\n          font-size: 9px;\n          font-weight: 500;\n          color: #64748b;\n          white-space: nowrap;\n        }\n\n        .devineers-hero-eyebrow {\n          display: flex;\n          align-items: center;\n          gap: 8px;\n          font-size: 11px;\n          font-weight: 700;\n          letter-spacing: 1px;\n          color: #15803d;\n          text-transform: uppercase;\n          margin: 0;\n        }\n\n        .devineers-eyebrow-dot {\n          width: 6px;\n          height: 6px;\n          border-radius: 50%;\n          background: #22c55e;\n          display: inline-block;\n          animation: devineersBlink 2s ease-in-out infinite;\n        }\n\n        @keyframes devineersBlink {\n          0%, 100% { opacity: 1; }\n          50%       { opacity: 0.3; }\n        }\n\n        .devineers-hero-headline {\n          font-size: clamp(2.4rem, 4.2vw, 3.6rem);\n          font-weight: 900;\n          line-height: 1.15;\n          letter-spacing: -0.03em;\n          color: #0f172a;\n          margin: 0;\n        }\n\n        .devineers-headline-accent {\n          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);\n          -webkit-background-clip: text;\n          -webkit-text-fill-color: transparent;\n        }\n\n        .devineers-hero-sub {\n          font-size: 15px;\n          line-height: 1.65;\n          color: #475569;\n          max-width: 490px;\n          margin: 0;\n        }\n\n        .devineers-hero-ctas {\n          display: flex;\n          gap: 12px;\n          flex-wrap: wrap;\n        }\n\n        .devineers-btn-primary {\n          display: inline-flex;\n          align-items: center;\n          gap: 8px;\n          background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);\n          color: #fff;\n          text-decoration: none;\n          font-size: 14px;\n          font-weight: 600;\n          padding: 12px 26px;\n          border-radius: 8px;\n          transition: all 0.2s ease;\n          box-shadow: 0 4px 14px rgba(22, 163, 74, 0.25);\n        }\n        \n        .devineers-btn-primary:hover {\n          transform: translateY(-1px);\n          box-shadow: 0 6px 20px rgba(22, 163, 74, 0.35);\n        }\n\n        .devineers-btn-outline {\n          display: inline-flex;\n          align-items: center;\n          gap: 8px;\n          background: #ffffff;\n          color: #1e293b;\n          text-decoration: none;\n          font-size: 14px;\n          font-weight: 600;\n          padding: 11px 24px;\n          border-radius: 8px;\n          border: 1.5px solid #cbd5e1;\n          transition: all 0.2s ease;\n        }\n        \n        .devineers-btn-outline:hover {\n          border-color: #16a34a;\n          color: #16a34a;\n          background: #f0fdf4;\n        }\n\n        .devineers-hero-stats {\n          display: flex;\n          gap: 2.5rem;\n          padding-top: 1.5rem;\n          border-top: 1px solid #e2e8f0;\n          width: fit-content;\n        }\n\n        .devineers-stat {\n          display: flex;\n          flex-direction: column;\n        }\n\n        .devineers-stat-num {\n          font-size: 1.6rem;\n          font-weight: 800;\n          color: #0f172a;\n          line-height: 1.2;\n        }\n\n        .devineers-stat-label {\n          font-size: 12px;\n          color: #64748b;\n          font-weight: 500;\n        }\n\n        .devineers-hero-right {\n          display: flex;\n          flex-direction: column;\n          gap: 20px;\n          min-width: 0;\n          width: 100%;\n        }\n\n        .devineers-image-container {\n          position: relative;\n          border-radius: 16px;\n          overflow: hidden;\n          background: #f8fafc;\n          border: 1px solid #e2e8f0;\n          width: 100%;\n          max-width: 480px;\n          aspect-ratio: 4 / 3;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          box-shadow: 0 8px 30px rgba(0,0,0,0.03);\n          margin: 0 auto;\n        }\n\n        .devineers-img-main {\n          width: 85%;\n          height: 85%;\n          object-fit: contain;\n          transition: transform 0.3s ease;\n        }\n        \n        .devineers-image-container:hover .devineers-img-main {\n          transform: scale(1.03);\n        }\n\n        .devineers-img-badge {\n          position: absolute;\n          bottom: 14px;\n          left: 14px;\n          background: #ffffff;\n          border: 1px solid #bbf7d0;\n          border-radius: 100px;\n          padding: 6px 12px;\n          font-size: 11px;\n          font-weight: 600;\n          color: #16a34a;\n          display: flex;\n          align-items: center;\n          gap: 6px;\n          box-shadow: 0 4px 12px rgba(0,0,0,0.04);\n        }\n\n        .devineers-services-card {\n          background: #ffffff;\n          border: 1px solid #e2e8f0;\n          border-radius: 16px;\n          padding: 18px 16px;\n          display: flex;\n          flex-direction: column;\n          gap: 12px;\n          overflow: hidden;\n          max-width: 480px;\n          width: 100%;\n          margin: 0 auto;\n          box-shadow: 0 8px 30px rgba(0,0,0,0.02);\n        }\n\n        .devineers-services-label {\n          font-size: 11px;\n          font-weight: 700;\n          letter-spacing: 0.05em;\n          text-transform: uppercase;\n          color: #64748b;\n          margin: 0 0 2px;\n        }\n\n        .devineers-ticker-track {\n          overflow: hidden;\n          width: 100%;\n          mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent);\n          -webkit-mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent);\n        }\n\n        .devineers-ticker-inner {\n          display: flex;\n          gap: 8px;\n          width: max-content;\n        }\n\n        .devineers-ticker-ltr { animation: devineersLtr 25s linear infinite; }\n        .devineers-ticker-rtl { animation: devineersRtl 25s linear infinite; }\n\n        @keyframes devineersLtr {\n          from { transform: translateX(0); }\n          to   { transform: translateX(-50%); }\n        }\n\n        @keyframes devineersRtl {\n          from { transform: translateX(-50%); }\n          to   { transform: translateX(0); }\n        }\n\n        .devineers-ticker-chip {\n          display: inline-flex;\n          align-items: center;\n          gap: 6px;\n          background: #f8fafc;\n          border: 1px solid #e2e8f0;\n          border-radius: 100px;\n          padding: 6px 12px;\n          font-size: 12px;\n          font-weight: 500;\n          color: #334155;\n          white-space: nowrap;\n          flex-shrink: 0;\n        }\n\n        @media (max-width: 968px) {\n          .devineers-hero-section {\n            padding: 4rem 0;\n            min-height: auto;\n          }\n          \n          .devineers-hero-inner {\n            grid-template-columns: 1fr;\n            gap: 3rem;\n          }\n\n          .devineers-hero-right {\n            order: -1;\n          }\n\n          .devineers-hero-headline {\n            font-size: 2.4rem;\n          }\n        }\n      "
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
                <span>{"Digital Excellence"}</span>
                <span className="w-1 h-1 rounded-full bg-green-400"></span>
                <span>{"Creative Solutions"}</span>
                <span className="w-1 h-1 rounded-full bg-green-400"></span>
                <span>{"Tech Driven"}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                {"What "}
                <span className="text-green-600">{"We Build"}</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {
                  "From concept to launch, we deliver cutting-edge digital products that help businesses thrive in the modern web."
                }
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-green-50 group-hover:bg-green-600">
                    <ReferenceIcon name="03b45da36a93ba" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Web Development"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Custom-built responsive websites and web applications using modern frameworks like React, Next.js, and Node.js."
                    }
                  </p>
                </div>
              </div>
              <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-sky-50 group-hover:bg-sky-600">
                    <ReferenceIcon name="b6be2c20e484a0" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"UI/UX Design"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "User-centered interface designs that blend aesthetics with functionality for seamless digital experiences."
                    }
                  </p>
                </div>
              </div>
              <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-violet-50 group-hover:bg-violet-600">
                    <ReferenceIcon name="efb97d2426c635" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Custom App Development"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Tailored software solutions from concept to deployment, built to scale with your business needs."
                    }
                  </p>
                </div>
              </div>
              <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-rose-50 group-hover:bg-rose-600">
                    <ReferenceIcon name="51929412c2d065" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"SEO Optimization"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Data-driven SEO strategies that boost your online visibility and drive organic traffic to your platform."
                    }
                  </p>
                </div>
              </div>
              <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-green-50 group-hover:bg-green-600">
                    <ReferenceIcon name="7b2410fd60aadd" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"E-Commerce Solutions"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "End-to-end online store development with secure payment integration, inventory management, and analytics."
                    }
                  </p>
                </div>
              </div>
              <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-colors duration-300 bg-teal-50 group-hover:bg-teal-600">
                    <ReferenceIcon name="38ba1da48defc9" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-[3.5rem]">
                    {"Digital Branding"}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                    {
                      "Complete brand identity design including logos, brand guidelines, and corporate visual systems."
                    }
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-12">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {"Why Work With Us"}
                </h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-green-600">
                      <ReferenceIcon name="c3d2ae3285bd09" />
                    </div>
                    <span className="text-gray-700 font-medium">
                      {"Lightning-fast project delivery"}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-sky-600">
                      <ReferenceIcon name="def2fe20da38c7" />
                    </div>
                    <span className="text-gray-700 font-medium">
                      {"Dedicated project management"}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-amber-500">
                      <ReferenceIcon name="91ecb8bf6bad4b" />
                    </div>
                    <span className="text-gray-700 font-medium">
                      {"Award-winning design team"}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-violet-600">
                      <ReferenceIcon name="f984b26f219117" />
                    </div>
                    <span className="text-gray-700 font-medium">
                      {"Clean, maintainable code"}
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
                  {"Web Devineers Agency"}
                </p>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-5xl md:text-6xl font-extrabold text-white">
                    {"50+"}
                  </span>
                  <span className="text-green-200 font-medium">
                    {"Projects Delivered"}
                  </span>
                </div>
                <p className="text-green-100 mb-8 leading-relaxed max-w-md">
                  {
                    "Our team of experienced developers and designers work closely with you to bring your vision to life with clean code and stunning design."
                  }
                </p>
                <Button
                  className="bg-amber-400 hover:bg-amber-300 text-green-900 font-bold py-3 px-6 rounded-lg w-fit transition-colors duration-300"
                  onClick={() => navigate("/pocomatdevineers-enroll")}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="Web Development course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/8903c8c0d43a6e.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Development"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"Web Development"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Build responsive websites and powerful web apps using React, Next.js, Node.js, and Tailwind CSS. Full-stack training from frontend to deployment."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"2-6 Weeks"}</span>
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
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View full details for Web Development"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/web-development")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="UI/UX Design course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/6465775ee44b5a.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Design"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"UI/UX Design"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Master user research, wireframing, prototyping, and design systems. Create intuitive interfaces that drive engagement and delight users."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"1-3 Weeks"}</span>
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
                        {"(256)"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                    <ReferenceIcon name="7b46d8874073ba" />
                    <span>{"980 active students"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View full details for UI/UX Design"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/ui-ux-design")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="Graphic Design course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/1e521eb3fafc2f.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Creative"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"Graphic Design"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Learn visual storytelling with Photoshop, Illustrator, and InDesign. Create logos, branding, print materials, and digital assets."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"3-7 Days"}</span>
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
                        {"(198)"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                    <ReferenceIcon name="7b46d8874073ba" />
                    <span>{"760 active students"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View full details for Graphic Design"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/graphic-design")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="SEO Optimization course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/8caac4cdd8646c.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Marketing"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"SEO Optimization"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Data-driven SEO strategies: keyword research, on-page optimization, technical audits, and monthly performance reporting to boost rankings."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"Ongoing"}</span>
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
                        {"(167)"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                    <ReferenceIcon name="7b46d8874073ba" />
                    <span>{"540 active students"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View full details for SEO Optimization"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/seo-optimization")
                      }
                    >
                      <span>{"View Details"}</span>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="Custom App Development course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/b431e1b369bf62.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Development"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"Custom App Development"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Tailor-made software applications designed for your business. RESTful APIs, database design, cloud deployment, and full-stack architecture."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"4-12 Weeks"}</span>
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
                        {"(124)"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                    <ReferenceIcon name="7b46d8874073ba" />
                    <span>{"380 active students"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View details for Custom App Development"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/custom-app-dev")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="E-Commerce Solutions course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/69619c9450c9c3.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Business"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"E-Commerce Solutions"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Launch your online store with product catalogs, payment gateways, inventory management, and mobile-responsive storefronts."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"3-8 Weeks"}</span>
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
                        {"(98)"}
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
                      aria-label="View details for E-Commerce Solutions"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/ecommerce-solutions")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="Advanced Web Development course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/897e8e948790ed.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Development"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"Advanced Web Development"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Deep dive into modern frameworks: React hooks, Next.js SSR, Node.js APIs, authentication, and production deployment strategies."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"6-12 Weeks"}</span>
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
                        {"(215)"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                    <ReferenceIcon name="7b46d8874073ba" />
                    <span>{"890 active students"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View details for Advanced Web Development"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/web-development")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-green-500/30 shadow-sm hover:shadow-xl hover:shadow-green-900/[0.03] transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                  <img
                    alt="Advanced UI/UX & Branding course cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src="/assets/reference/2c3a138ddbd8f0.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Design"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"Advanced UI/UX & Branding"}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Comprehensive design mastery: design systems, accessibility, motion design, branding strategy, and developer handoff workflows."
                    }
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-3 border-b border-dashed border-slate-100 pb-3">
                    <ReferenceIcon name="511764e2b079fc" />
                    <span>{"4-8 Weeks"}</span>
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
                        {"(145)"}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-5 text-xs font-medium text-slate-500">
                    <ReferenceIcon name="7b46d8874073ba" />
                    <span>{"610 active students"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-base font-black text-slate-900 tracking-tight">
                      {"Contact For Pricing"}
                    </span>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View details for Advanced UI/UX & Branding"
                      onClick={() =>
                        navigate("/pocomatdevineers-course/ui-ux-design")
                      }
                    >
                      <span>{"View Details"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative py-20 md:py-28 bg-[#fafbfc] overflow-hidden">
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
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-4">
                {"Our Expertise"}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
                {"What "}
                <span className="text-green-600">{"We Offer"}</span>
              </h2>
              <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">
                {
                  "Web Devineers provides a comprehensive range of digital services, from stunning website design to powerful custom applications."
                }
              </p>
            </div>
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {
                    "We combine creativity with technical excellence to deliver digital products that drive real business results."
                  }
                </p>
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="45a703f280b8e9" />
                    </div>
                    <span>{"Web Development (React, Next.js, Node.js)"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="f98ea68eca669b" />
                    </div>
                    <span>{"UI/UX Design & Graphic Design Services"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="38d1d47e061e25" />
                    </div>
                    <span>{"Database Management & Cloud Architecture"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <div className="p-2 bg-slate-50 text-green-600 border border-slate-100 rounded-lg text-lg shrink-0">
                      <ReferenceIcon name="1bc998878d7a13" />
                    </div>
                    <span>{"SEO Optimization & Digital Marketing"}</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 pt-8 lg:pt-0 lg:pl-8">
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Expert Developers"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Our team consists of skilled full-stack developers with years of hands-on industry experience."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Modern Approach"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "We use the latest frameworks and best practices to deliver clean, maintainable, and scalable code."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Client-Focused"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "Every project is managed with transparent communication, regular updates, and collaborative feedback."
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <ReferenceIcon name="c361306ea20b4a" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {"Timely Delivery"}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {
                        "We respect deadlines and deliver projects on time without compromising on quality."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="relative py-20 md:py-28 bg-white overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.25]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          ></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-4">
                {"What We Do"}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
                {"Our "}
                <span className="text-green-600">{"Services"}</span>
              </h2>
              <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">
                {
                  "End-to-end digital solutions tailored to elevate your brand and grow your business."
                }
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-colors duration-300 bg-emerald-50 group-hover:bg-emerald-600">
                    <ReferenceIcon name="b067850667ea8c" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {"Website Making"}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-3">
                    {"Custom websites that make an impact."}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                    {
                      "We build fast, responsive, and SEO-optimized websites tailored to your brand. From simple business sites to dynamic multi-page platforms, every site is crafted with modern technology for peak performance."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50/50 text-emerald-600 border border-emerald-200">
                      {"Contact For Pricing"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                      {"5-10 Days"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-5">
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30ef3947466bb7" />
                      {"Custom responsive design (mobile, tablet, desktop)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30ef3947466bb7" />
                      {"Up to 5 pages (Home, About, Services, Blog, Contact)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30ef3947466bb7" />
                      {"Contact form integration"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30ef3947466bb7" />
                      {"Social media links integration"}
                    </li>
                    <li className="text-xs text-slate-400 font-medium pl-5">
                      {"+5 more"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-colors duration-300 bg-sky-50 group-hover:bg-sky-600">
                    <ReferenceIcon name="25eca706c76e97" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {"UI/UX Design"}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-3">
                    {"Designs that users love."}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                    {
                      "We create intuitive, beautiful interfaces backed by solid UX research. Every pixel is purpose-driven to maximize engagement, conversions, and user satisfaction."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-sky-50/50 text-sky-600 border border-sky-200">
                      {"Contact For Pricing"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                      {"5-10 Days"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-5">
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="5e4883e29eade0" />
                      {"User research & competitor analysis"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="5e4883e29eade0" />
                      {"Wireframes & user flow diagrams"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="5e4883e29eade0" />
                      {"High-fidelity Figma mockups"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="5e4883e29eade0" />
                      {"Interactive clickable prototype"}
                    </li>
                    <li className="text-xs text-slate-400 font-medium pl-5">
                      {"+5 more"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-colors duration-300 bg-violet-50 group-hover:bg-violet-600">
                    <ReferenceIcon name="855c40eb0289fc" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {"SEO Optimization"}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-3">
                    {"Get found on Google."}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                    {
                      "Our data-driven SEO strategies boost your search rankings, drive organic traffic, and grow your online presence. We use white-hat techniques for sustainable long-term results."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-violet-50/50 text-violet-600 border border-violet-200">
                      {"Contact For Pricing"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                      {"Ongoing / Monthly"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-5">
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30546029014113" />
                      {"Comprehensive SEO audit"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30546029014113" />
                      {"Keyword research & competitor analysis"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30546029014113" />
                      {"On-page optimization (meta tags, headers, content)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="30546029014113" />
                      {"Technical SEO (site speed, mobile, schema)"}
                    </li>
                    <li className="text-xs text-slate-400 font-medium pl-5">
                      {"+5 more"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-colors duration-300 bg-rose-50 group-hover:bg-rose-600">
                    <ReferenceIcon name="d14ccc8631d5e9" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {"Graphic Design"}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-3">
                    {"Visuals that tell your story."}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                    {
                      "From brand identity to marketing collateral, we deliver stunning visual designs that make your brand stand out and communicate your message effectively across all media."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-rose-50/50 text-rose-600 border border-rose-200">
                      {"Contact For Pricing"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                      {"3-7 Days"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-5">
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="b8d6e672e249b3" />
                      {"Social media posts (Instagram, Facebook, LinkedIn)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="b8d6e672e249b3" />
                      {"Business cards & letterheads"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="b8d6e672e249b3" />
                      {"Brochures & flyers (print-ready)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="b8d6e672e249b3" />
                      {"Banners & posters (digital & print)"}
                    </li>
                    <li className="text-xs text-slate-400 font-medium pl-5">
                      {"+5 more"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-colors duration-300 bg-amber-50 group-hover:bg-amber-600">
                    <ReferenceIcon name="7be635526e75eb" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {"Logo Design"}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-3">
                    {"A logo your brand deserves."}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                    {
                      "We craft unique, memorable logos that capture your brand essence. Every logo is custom-made with careful attention to typography, color psychology, and scalability across all mediums."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-amber-50/50 text-amber-600 border border-amber-200">
                      {"Contact For Pricing"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                      {"3-5 Days"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-5">
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="3ce55b63023526" />
                      {"3 unique logo concepts"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="3ce55b63023526" />
                      {"Unlimited revisions until perfect"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="3ce55b63023526" />
                      {"Vector format (AI, EPS, SVG)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="3ce55b63023526" />
                      {"PNG & JPG formats (transparent bg)"}
                    </li>
                    <li className="text-xs text-slate-400 font-medium pl-5">
                      {"+5 more"}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 transition-colors duration-300 bg-teal-50 group-hover:bg-teal-600">
                    <ReferenceIcon name="fcb40a8d96557d" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {"Basic Web Services"}
                  </h3>
                  <p className="text-sm text-green-600 font-semibold mb-3">
                    {"Everything your website needs to run."}
                  </p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                    {
                      "We handle the technical foundation so you can focus on your business. Domain registration, hosting, email setup, SSL certificates, and ongoing maintenance — all in one place."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-teal-50/50 text-teal-600 border border-teal-200">
                      {"Contact For Pricing"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                      {"1-3 Days"}
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-5">
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="0d27cabe7b2187" />
                      {"Domain name registration & renewal"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="0d27cabe7b2187" />
                      {"Web hosting setup (shared or VPS)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="0d27cabe7b2187" />
                      {"Professional email setup (yourname@yourdomain.com)"}
                    </li>
                    <li className="flex items-start gap-2 text-xs text-slate-500">
                      <ReferenceIcon name="0d27cabe7b2187" />
                      {"SSL certificate installation"}
                    </li>
                    <li className="text-xs text-slate-400 font-medium pl-5">
                      {"+5 more"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="text-center mt-10">
              <Link
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-md hover:shadow-lg"
                to="/pocomatdevineers-services"
              >
                {"View Full Service Details "}
                <ReferenceIcon name="224763c4bdf9be" />
              </Link>
            </div>
          </div>
        </section>
        <section className="relative py-20 md:py-28 bg-white overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-green-50/50 to-transparent pointer-events-none"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-4">
                {"Our People"}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
                {"Meet "}
                <span className="text-green-600">{"Our Team"}</span>
              </h2>
              <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mt-4 font-medium leading-relaxed">
                {
                  "Talented individuals working together to build exceptional digital experiences."
                }
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="group">
                <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                  <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                  <div className="relative z-10 mx-auto">
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                      <img
                        alt="Ashim Shrestha portrait"
                        className="w-full h-full object-cover"
                        src="/assets/reference/7e491f3f3c085a.jpg"
                      />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-4">
                    {"Ashim Shrestha"}
                  </h3>
                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                      {"Branch Chief"}
                    </p>
                  </div>
                  <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                    <p className="text-[11px] font-medium text-green-700">
                      {"Leadership"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="group">
                <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                  <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                  <div className="relative z-10 mx-auto">
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                      <img
                        alt="Manu portrait"
                        className="w-full h-full object-cover"
                        src="/assets/reference/5987904a8001e7.jpg"
                      />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-4">
                    {"Manu"}
                  </h3>
                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                      {
                        "Designer | Office Work Manager | Content Creator | Marketing Operator"
                      }
                    </p>
                  </div>
                  <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                    <p className="text-[11px] font-medium text-green-700">
                      {"UI/UX"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="group">
                <div className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden text-center pt-10 pb-6 px-6 flex flex-col h-full">
                  <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 group-hover:from-green-600 group-hover:via-emerald-600 group-hover:to-teal-600 transition-all duration-500"></div>
                  <div className="relative z-10 mx-auto">
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-white mx-auto group-hover:scale-105 transition-all duration-500">
                      <img
                        alt="Manju Chhetri portrait"
                        className="w-full h-full object-cover"
                        src="/assets/reference/6bd4bbc77d54f8.jpg"
                      />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-4">
                    {"Manju Chhetri"}
                  </h3>
                  <div className="flex items-center justify-center gap-1.5 mt-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                      {"Designer | Office Work Manager  "}
                    </p>
                  </div>
                  <div className="mt-3 px-3 py-1.5 bg-green-50 rounded-full border border-green-100 inline-block">
                    <p className="text-[11px] font-medium text-green-700">
                      {"UI/UX"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-10">
              <Link
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all shadow-md hover:shadow-lg"
                to="/pocomatdevineers-team"
              >
                {"View Full Team "}
                <ReferenceIcon name="3612518526e062" />
              </Link>
            </div>
          </div>
        </section>
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-green-700 via-green-800 to-green-950 text-white overflow-hidden">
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
                  {"Ready to Build "}
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
                    {"Your Digital Future?"}
                  </span>
                </h2>
                <p className="text-base md:text-lg text-green-100/90 mb-8 leading-relaxed font-medium max-w-xl">
                  {
                    "Let's turn your ideas into powerful digital solutions. From stunning websites to custom software, our team delivers results that drive growth."
                  }
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                  <Button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-orange-950/20 transform hover:-translate-y-0.5">
                    {"Start a Project "}
                    <ReferenceIcon name="b44d64d2909e87" />
                  </Button>
                  <Button
                    className="w-full sm:w-auto bg-white/10 hover:bg-white text-white hover:text-green-900 font-bold py-3.5 px-8 rounded-xl border border-white/20 hover:border-white transition-all duration-200"
                    onClick={() => navigate("/pocomatdevineers-portfolio")}
                  >
                    {"View Our Portfolio"}
                  </Button>
                </div>
                <div className="space-y-3.5 pt-6 border-t border-green-600/50 text-green-100/90 font-medium text-sm">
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
                    href="mailto:devineers@pocomat.com"
                    className="flex items-center gap-3 hover:text-white transition-colors duration-150 w-fit"
                  >
                    <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                      <ReferenceIcon name="67a41c18fabca0" />
                    </div>
                    <span>{"devineers@pocomat.com"}</span>
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                      <ReferenceIcon name="5f329e9edebb33" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 tracking-wide">
                        {"Modern Tech Stack"}
                      </h3>
                      <p className="text-sm text-green-100/80 leading-relaxed">
                        {
                          "We use React, Next.js, Node.js, and cloud-native technologies to build fast, scalable, and maintainable applications."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                      <ReferenceIcon name="118b371c4d0c63" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 tracking-wide">
                        {"Pixel-Perfect Design"}
                      </h3>
                      <p className="text-sm text-green-100/80 leading-relaxed">
                        {
                          "Every interface is meticulously crafted for usability, accessibility, and visual appeal across all devices."
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 transform hover:-translate-y-0.5">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 bg-amber-500/10 rounded-xl border border-amber-400/20 flex-shrink-0">
                      <ReferenceIcon name="70ad4d3a65e118" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 tracking-wide">
                        {"Responsive & Fast"}
                      </h3>
                      <p className="text-sm text-green-100/80 leading-relaxed">
                        {
                          "Your website will look stunning on every screen size and load lightning-fast, keeping your visitors engaged."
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
                  "Find answers to common questions about our services, process, pricing, and more."
                }
              </p>
            </div>
            <div className="space-y-4">
              <FaqItem
                key="ddb78f93b875e5"
                question="What services does Web Devineers offer?"
                answer="We offer a full spectrum of digital services including web development, UI/UX design, graphic design, SEO optimization, custom app development, and e-commerce solutions."
              />
              <FaqItem
                key="cfb7776f41f4cb"
                question="How long does it take to build a website?"
                answer="Timeline depends on complexity. A standard business website takes 2-4 weeks, while custom web applications may take 6-12 weeks depending on features and requirements."
              />
              <FaqItem
                key="7a6de1bc154feb"
                question="Do you provide maintenance after launch?"
                answer="Yes, we offer comprehensive maintenance packages including updates, backups, security monitoring, performance optimization, and content updates."
              />
              <FaqItem
                key="9ae244492d5928"
                question="What technologies do you use?"
                answer="We specialize in modern technologies including React, Next.js, Node.js, Tailwind CSS, MongoDB, PostgreSQL, and cloud platforms like AWS and Vercel."
              />
              <FaqItem
                key="342fc94f714a8f"
                question="Can you redesign my existing website?"
                answer="Absolutely! We can revamp your existing website with a modern design, improved performance, better SEO, and enhanced user experience while preserving your brand identity."
              />
              <FaqItem
                key="b1f80b2e2c7860"
                question="How much does a website cost?"
                answer="Pricing varies based on project scope, features, and complexity. We offer free initial consultations to understand your needs and provide a transparent quote."
              />
              <FaqItem
                key="abc1e27e6b76b7"
                question="Do you offer SEO services?"
                answer="Yes, our SEO packages include keyword research, on-page optimization, technical SEO, content strategy, and monthly performance reporting to improve your search rankings."
              />
              <FaqItem
                key="d753b7deba7368"
                question="How do I get started with a project?"
                answer="Simply click the 'Get a Quote' button or contact us directly. We'll schedule a free consultation to discuss your goals, timeline, and budget before starting."
              />
            </div>
          </div>
        </section>
        <ManagedCollection
          section="devineers"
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
                    {"Client Success"}
                  </div>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                    <span className="text-green-600">{"Testimonials"}</span>
                  </h2>
                  <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                    {
                      "Hear from our clients about their experience working with Web Devineers."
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
                            alt="Testing News And Notice"
                            className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shrink-0"
                            src="/assets/reference/135896b103ad50.png"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 text-sm truncate">
                              {"Testing News And Notice"}
                            </p>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {"Jul 23, 2026"}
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
                          {"Checking the News and Notice"}
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-4 flex-grow">
                          {"“Checking the testomonial”"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-16 md:mt-20">
                  <Button className="bg-slate-950 hover:bg-green-600 text-white font-bold text-sm py-4 px-8 rounded-xl transition-all duration-200 shadow-lg shadow-slate-950/[0.04] hover:shadow-green-600/10 tracking-wide transform hover:-translate-y-0.5">
                    {"Start Your Project Today"}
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
      </div>
    </FaqProvider>
  );
}
