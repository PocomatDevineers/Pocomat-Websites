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
function PortfolioEmpty() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="col-span-full text-center py-16 text-slate-400">
        {"No projects found in this category yet."}
      </div>
    </div>
  );
}
export default function PortfolioPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const [category, setCategory] = useState("Websites");
  return (
    <>
      <section className="relative py-20 md:py-28 bg-[#fafbfc] overflow-hidden">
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
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wide mb-4">
              {"Our Work"}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
              {"Our "}
              <span className="text-green-600">{"Portfolio"}</span>
            </h1>
            <p className="text-base text-slate-500 max-w-2xl mx-auto">
              {
                "Explore our recent projects across websites, mobile apps, social media marketing, graphic design, and logo design."
              }
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Button
              className={
                category === "Websites"
                  ? "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-green-600 text-white shadow-md shadow-green-600/20"
                  : "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-slate-600 border border-slate-200 hover:border-green-600 hover:text-green-600"
              }
              onClick={() => setCategory("Websites")}
            >
              {"Websites"}
            </Button>
            <Button
              className={
                category === "Mobile Apps"
                  ? "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-green-600 text-white shadow-md shadow-green-600/20"
                  : "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-slate-600 border border-slate-200 hover:border-green-600 hover:text-green-600"
              }
              onClick={() => setCategory("Mobile Apps")}
            >
              {"Mobile Apps"}
            </Button>
            <Button
              className={
                category === "Social Media Marketing"
                  ? "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-green-600 text-white shadow-md shadow-green-600/20"
                  : "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-slate-600 border border-slate-200 hover:border-green-600 hover:text-green-600"
              }
              onClick={() => setCategory("Social Media Marketing")}
            >
              {"Social Media Marketing"}
            </Button>
            <Button
              className={
                category === "Graphic Design"
                  ? "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-green-600 text-white shadow-md shadow-green-600/20"
                  : "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-slate-600 border border-slate-200 hover:border-green-600 hover:text-green-600"
              }
              onClick={() => setCategory("Graphic Design")}
            >
              {"Graphic Design"}
            </Button>
            <Button
              className={
                category === "Logo Design"
                  ? "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-green-600 text-white shadow-md shadow-green-600/20"
                  : "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-slate-600 border border-slate-200 hover:border-green-600 hover:text-green-600"
              }
              onClick={() => setCategory("Logo Design")}
            >
              {"Logo Design"}
            </Button>
          </div>
          {category === "Websites" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div
                className="group bg-white rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://pocomat.com/",
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    alt="Pocomat preview"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="/assets/reference/e7619d0c4efda7.png"
                  />
                  <div className="absolute inset-0 bg-green-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="flex items-center gap-2 bg-white text-green-700 text-sm font-bold px-4 py-2.5 rounded-full shadow-lg">
                      {"Visit Website "}
                      <ReferenceIcon name="db405348725f32" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-green-600/90 px-2.5 py-1 rounded-full">
                    {"Website"}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {"Pocomat"}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-grow">
                    {
                      "Pocomat is a growing organization based in Pokhara, Nepal, focused on education, technology, and digital innovation. "
                    }
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {"React"}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {"Node.js"}
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="group bg-white rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://pacificbarista.com.np/",
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    alt="PacificBarista preview"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="/assets/reference/64f2880fb7b00e.png"
                  />
                  <div className="absolute inset-0 bg-green-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="flex items-center gap-2 bg-white text-green-700 text-sm font-bold px-4 py-2.5 rounded-full shadow-lg">
                      {"Visit Website "}
                      <ReferenceIcon name="db405348725f32" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-green-600/90 px-2.5 py-1 rounded-full">
                    {"Website"}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {"PacificBarista"}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-grow">
                    {
                      "Pacific Barista Academy, a barista training school on New Road in Pokhara. It's built around expert-led courses with hands-on espresso training and latte art, leading to certification on completion."
                    }
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {"React"}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {"Node.js"}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {"Figma"}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      {"Express.js"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <PortfolioEmpty />
          )}
          <div className="text-center mt-16">
            <Link
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg"
              to="/pocomatdevineers-quote"
            >
              {"Start Your Project "}
              <ReferenceIcon name="99f2de050d8356" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
