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
import Service_website_making from "../services/website-making";
import Service_ui_ux_design from "../services/ui-ux-design";
import Service_seo_optimization from "../services/seo-optimization";
import Service_graphic_design from "../services/graphic-design";
import Service_logo_design from "../services/logo-design";
import Service_basic_web_services from "../services/basic-web-services";
export default function ServicesPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const [service, setService] = useState<string | null>(params.get("service"));
  const selectService = (id: string | null) => {
    setService(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  if (service === "website-making")
    return <Service_website_making selectService={selectService} />;
  if (service === "ui-ux-design")
    return <Service_ui_ux_design selectService={selectService} />;
  if (service === "seo-optimization")
    return <Service_seo_optimization selectService={selectService} />;
  if (service === "graphic-design")
    return <Service_graphic_design selectService={selectService} />;
  if (service === "logo-design")
    return <Service_logo_design selectService={selectService} />;
  if (service === "basic-web-services")
    return <Service_basic_web_services selectService={selectService} />;
  return (
    <>
      <div className="min-h-screen bg-white">
        <section className="relative py-20 md:py-28 bg-gradient-to-br from-green-50 to-emerald-50 overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(rgb(22, 163, 74) 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          ></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200 uppercase tracking-wider mb-4">
              {"Web Devineers Agency"}
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-950 tracking-tight mb-4">
              {"Our "}
              <span className="text-green-600">{"Services"}</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
              {
                "From concept to launch — we provide everything your business needs to succeed online."
              }
            </p>
          </div>
        </section>
        <section className="py-16 md:py-20 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Button
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full cursor-pointer flex flex-col"
              onClick={() => selectService("website-making")}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 to-green-600"></div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-emerald-50 hover:bg-emerald-600 transition-colors duration-300">
                  <ReferenceIcon name="f3377ff2405357" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {"Website Making"}
                </h3>
                <p className="text-sm font-semibold mb-3">
                  {"Custom websites that make an impact."}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {
                    "We build fast, responsive, and SEO-optimized websites tailored to your brand. From simple business sites to dynamic multi-page platforms, every site is crafted with modern technology for peak performance."
                  }
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                    {"Contact For Pricing"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                    {"5-10 Days"}
                  </span>
                </div>
              </div>
            </Button>
            <Button
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full cursor-pointer flex flex-col"
              onClick={() => selectService("ui-ux-design")}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 to-blue-600"></div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-sky-50 hover:bg-sky-600 transition-colors duration-300">
                  <ReferenceIcon name="bf82653d329f19" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {"UI/UX Design"}
                </h3>
                <p className="text-sm font-semibold mb-3">
                  {"Designs that users love."}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {
                    "We create intuitive, beautiful interfaces backed by solid UX research. Every pixel is purpose-driven to maximize engagement, conversions, and user satisfaction."
                  }
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-700">
                    {"Contact For Pricing"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                    {"5-10 Days"}
                  </span>
                </div>
              </div>
            </Button>
            <Button
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full cursor-pointer flex flex-col"
              onClick={() => selectService("seo-optimization")}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 to-purple-600"></div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-violet-50 hover:bg-violet-600 transition-colors duration-300">
                  <ReferenceIcon name="c6587abbbac00c" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {"SEO Optimization"}
                </h3>
                <p className="text-sm font-semibold mb-3">
                  {"Get found on Google."}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {
                    "Our data-driven SEO strategies boost your search rankings, drive organic traffic, and grow your online presence. We use white-hat techniques for sustainable long-term results."
                  }
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-violet-50 text-violet-700">
                    {"Contact For Pricing"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                    {"Ongoing / Monthly"}
                  </span>
                </div>
              </div>
            </Button>
            <Button
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full cursor-pointer flex flex-col"
              onClick={() => selectService("graphic-design")}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-rose-500 to-pink-600"></div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-rose-50 hover:bg-rose-600 transition-colors duration-300">
                  <ReferenceIcon name="91041f2fdf3a3a" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {"Graphic Design"}
                </h3>
                <p className="text-sm font-semibold mb-3">
                  {"Visuals that tell your story."}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {
                    "From brand identity to marketing collateral, we deliver stunning visual designs that make your brand stand out and communicate your message effectively across all media."
                  }
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700">
                    {"Contact For Pricing"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                    {"3-7 Days"}
                  </span>
                </div>
              </div>
            </Button>
            <Button
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full cursor-pointer flex flex-col"
              onClick={() => selectService("logo-design")}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 to-orange-600"></div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-amber-50 hover:bg-amber-600 transition-colors duration-300">
                  <ReferenceIcon name="d9d73b260af14e" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {"Logo Design"}
                </h3>
                <p className="text-sm font-semibold mb-3">
                  {"A logo your brand deserves."}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {
                    "We craft unique, memorable logos that capture your brand essence. Every logo is custom-made with careful attention to typography, color psychology, and scalability across all mediums."
                  }
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
                    {"Contact For Pricing"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                    {"3-5 Days"}
                  </span>
                </div>
              </div>
            </Button>
            <Button
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left w-full cursor-pointer flex flex-col"
              onClick={() => selectService("basic-web-services")}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 to-cyan-600"></div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl mb-5 bg-teal-50 hover:bg-teal-600 transition-colors duration-300">
                  <ReferenceIcon name="dd9da85780ab44" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {"Basic Web Services"}
                </h3>
                <p className="text-sm font-semibold mb-3">
                  {"Everything your website needs to run."}
                </p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-grow">
                  {
                    "We handle the technical foundation so you can focus on your business. Domain registration, hosting, email setup, SSL certificates, and ongoing maintenance — all in one place."
                  }
                </p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700">
                    {"Contact For Pricing"}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-200">
                    {"1-3 Days"}
                  </span>
                </div>
              </div>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
