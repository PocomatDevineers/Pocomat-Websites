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
export default function Full_computeracademy_courses() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <section className="relative py-20 bg-[#fafbfc] border-t border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                {"Our Training "}
                <span className="text-green-600">{"Programs"}</span>
              </h2>
              <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto font-medium">
                {
                  "Explore our expert-led pathways designed for industry competence, government examinations, and corporate excellence."
                }
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-white relative">
                  <img
                    alt="Professional Computer Course course cover"
                    className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                    src="/assets/reference/c1f4c39a531f6c.jpg"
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
                  <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Designed to equip students with essential digital skills for today's workplace. From basic computer operations to advanced software applications, this course covers everything you need to excel in academics, jobs, or business."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <ReferenceIcon name="e0c9ce7f4a35c9" />
                      {"3 Months"}
                    </span>
                    <span className="text-slate-300">{"|"}</span>
                    <span className="text-slate-500 font-normal">
                      {"5 Topics covered"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                        {"Package Fee"}
                      </span>
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View syllabus for Professional Computer Course"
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
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-white relative">
                  <img
                    alt="Diploma In Computer Application course cover"
                    className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                    src="/assets/reference/d4647dba1e9a56.jpg"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                      {"Applications & Tools"}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                    {"Diploma In Computer Application"}
                  </h3>
                  <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Equips students with essential computer skills and practical knowledge for academic and professional use. Gaining real-world experience in designing, database management, and web development."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <ReferenceIcon name="e0c9ce7f4a35c9" />
                      {"3 Months"}
                    </span>
                    <span className="text-slate-300">{"|"}</span>
                    <span className="text-slate-500 font-normal">
                      {"5 Topics covered"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                        {"Package Fee"}
                      </span>
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View syllabus for Diploma In Computer Application"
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
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-white relative">
                  <img
                    alt="Accounting Courses course cover"
                    className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                    src="/assets/reference/597fd58021b22d.jpg"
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
                  <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Provides a strong foundation in accounting principles and practices. With practical exercises and real-life examples, learners gain the skills needed for school exams or professional operations."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <ReferenceIcon name="e0c9ce7f4a35c9" />
                      {"Comprehensive Track"}
                    </span>
                    <span className="text-slate-300">{"|"}</span>
                    <span className="text-slate-500 font-normal">
                      {"3 Topics covered"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                        {"Package Fee"}
                      </span>
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact for Pricing"}
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View syllabus for Accounting Courses"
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
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-white relative">
                  <img
                    alt="Database Management course cover"
                    className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                    src="/assets/reference/7042495082ca97.jpg"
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
                  <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Master the fundamentals of database design, management, and optimization. Learn how to store, organize, and manage data efficiently across diverse industries."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <ReferenceIcon name="e0c9ce7f4a35c9" />
                      {"3 Months"}
                    </span>
                    <span className="text-slate-300">{"|"}</span>
                    <span className="text-slate-500 font-normal">
                      {"5 Topics covered"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                        {"Package Fee"}
                      </span>
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View syllabus for Database Management"
                      onClick={() =>
                        navigate("/computeracademy-course/database-management")
                      }
                    >
                      <span>{"Syllabus"}</span>
                      <ReferenceIcon name="74e863eceb33f7" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-white relative">
                  <img
                    alt="LokSewa Computer Course course cover"
                    className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                    src="/assets/reference/1f3efe497831f4.jpg"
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
                  <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Specially designed for students preparing for Loksewa examinations in Nepal. Covers essential practical operations and theoretical data required by the structural Loksewa syllabus."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <ReferenceIcon name="e0c9ce7f4a35c9" />
                      {"2 Months"}
                    </span>
                    <span className="text-slate-300">{"|"}</span>
                    <span className="text-slate-500 font-normal">
                      {"5 Topics covered"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                        {"Package Fee"}
                      </span>
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View syllabus for LokSewa Computer Course"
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
              <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div className="h-48 w-full overflow-hidden bg-white relative">
                  <img
                    alt="Special Office Reception course cover"
                    className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                    src="/assets/reference/d4ea9ec0ffa6dd.jpg"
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
                  <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                    {
                      "Provides critical practical skills for office reception and administrative tasks. Gain the confidence and experience needed to handle front-desk duties and documentation professionally."
                    }
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <ReferenceIcon name="e0c9ce7f4a35c9" />
                      {"1 Week"}
                    </span>
                    <span className="text-slate-300">{"|"}</span>
                    <span className="text-slate-500 font-normal">
                      {"5 Topics covered"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                        {"Package Fee"}
                      </span>
                      <span className="text-base font-black text-slate-900 tracking-tight">
                        {"Contact For Pricing"}
                      </span>
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                      aria-label="View syllabus for Special Office Reception"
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
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
