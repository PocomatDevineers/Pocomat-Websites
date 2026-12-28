"use client";
import { useNavigate } from "@/lib/router";
import { useState } from "react";
import { ReferenceIcon } from "../Common/Icon";
import { Button } from "../Common/Button";
import { FaqProvider } from "../Sections/FaqItem";
import { DisclosureProvider } from "../Sections/Disclosure";

interface AcademyCourse {
  id: string;
  title: string;
  category: string;
  filterGroup: "Office & Career" | "Accounting & Data" | "Design & Media" | "Programming & IT";
  description: string;
  duration: string;
  topicsCount: string;
  image: string;
  slug?: string;
  enrollName: string;
  topics?: string[];
}

const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: "professional-computer",
    title: "Professional Computer Course",
    category: "Office Automation",
    filterGroup: "Office & Career",
    description:
      "Designed to equip students with essential digital skills for today's workplace. Covers English & Nepali typing, Windows fundamentals, MS Office (Word, Excel, PowerPoint), internet/email, and software management.",
    duration: "3 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/room.jpg",
    slug: "/computeracademy-course/professional-computer",
    enrollName: "Professional Computer Course",
  },
  {
    id: "diploma-computer",
    title: "Diploma In Computer Application",
    category: "Applications & Tools",
    filterGroup: "Office & Career",
    description:
      "Equips students with comprehensive computer skills and practical knowledge for academic and professional careers — covering advanced office suites, graphic design basics, database handling, and web fundamentals.",
    duration: "3 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/group.jpg",
    slug: "/computeracademy-course/diploma-computer",
    enrollName: "Diploma In Computer Application",
  },
  {
    id: "accounting-courses",
    title: "Accounting Courses (Tally, Busy, Swastik & Finpro)",
    category: "Financial Tech",
    filterGroup: "Accounting & Data",
    description:
      "Provides a strong foundation in computerized accounting, Nepal taxation compliance, banking workflows, and industry software including Tally, Busy, Swastik, Finpro, and Advanced Excel for accounting.",
    duration: "Comprehensive Track",
    topicsCount: "3 Topics covered",
    image: "/assets/reference/83a1dc341c96c2.jpg",
    slug: "/computeracademy-course/accounting-courses",
    enrollName: "Accounting Courses",
  },
  {
    id: "database-management",
    title: "Database Management",
    category: "Data Infrastructure",
    filterGroup: "Accounting & Data",
    description:
      "Master the fundamentals of relational database design, MS Access, SQL queries, PHP backend connections, and Oracle architecture to store, organize, and optimize data efficiently.",
    duration: "3 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/reference/c7a1657771a0c1.jpg",
    slug: "/computeracademy-course/database-management",
    enrollName: "Database Management",
  },
  {
    id: "loksewa-computer",
    title: "LokSewa Computer Course",
    category: "Public Service Exam",
    filterGroup: "Office & Career",
    description:
      "Specially designed for students preparing for LokSewa examinations in Nepal. Covers official syllabus theory, practical formatting in Word, Excel & PowerPoint, MCQ practice, and weekly mock tests.",
    duration: "2 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/reference/1f3efe497831f4.jpg",
    slug: "/computeracademy-course/loksewa-computer",
    enrollName: "LokSewa Computer Course",
  },
  {
    id: "office-reception",
    title: "Special Office Reception & Cashier",
    category: "Administrative Support",
    filterGroup: "Office & Career",
    description:
      "Short-term practical training for front-desk, cashier, and administrative roles — covering printing systems, photocopy scaling, high-speed scanning, official email protocols, and daily office workflows.",
    duration: "1 Week",
    topicsCount: "5 Topics covered",
    image: "/assets/reference/d4ea9ec0ffa6dd.jpg",
    slug: "/computeracademy-course/office-reception",
    enrollName: "Special Office Reception",
  },
  {
    id: "graphic-design",
    title: "Graphic Design & Multimedia",
    category: "Creative Design",
    filterGroup: "Design & Media",
    description:
      "Hands-on visual design training covering Adobe Photoshop, Illustrator, InDesign, and CorelDRAW for branding, social media creatives, print layouts, and commercial design projects.",
    duration: "3 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/reference/1e521eb3fafc2f.jpg",
    enrollName: "Graphic Design & Multimedia",
    topics: [
      "Design Principles, Typography & Color Theory",
      "Adobe Photoshop (Photo Retouching & Social Media Creatives)",
      "Adobe Illustrator & CorelDRAW (Logos & Vector Art)",
      "Adobe InDesign (Brochures, Books & Print Layouts)",
      "Real-World Branding Portfolio & Project Work",
    ],
  },
  {
    id: "web-design-development",
    title: "Web Design & Development",
    category: "Web Engineering",
    filterGroup: "Programming & IT",
    description:
      "Build responsive modern websites and dynamic web applications from scratch using HTML5, CSS3, JavaScript, PHP, MySQL, and WordPress with live deployment practice.",
    duration: "3 Months",
    topicsCount: "6 Topics covered",
    image: "/assets/reference/5414fe3f2a1873.jpg",
    enrollName: "Web Design & Development",
    topics: [
      "HTML5 Semantic Structure & Responsive CSS3 / Tailwind",
      "JavaScript Fundamentals & Interactive UI",
      "PHP Server-Side Programming",
      "MySQL Database Integration & CRUD Apps",
      "WordPress Theme Customization & CMS Management",
      "Domain, Hosting & Live Project Deployment",
    ],
  },
  {
    id: "programming-coding",
    title: "Programming & Coding (C, C++, Java, Python)",
    category: "Software Programming",
    filterGroup: "Programming & IT",
    description:
      "Develop strong computational thinking and software engineering fundamentals across C, C++, Java, and Python — ideal for SEE, +2, Bachelor IT students, and aspiring developers.",
    duration: "3 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/reference/8903c8c0d43a6e.jpg",
    enrollName: "Programming & Coding",
    topics: [
      "Programming Logic, Flowcharts & C Fundamentals",
      "Object-Oriented Programming with C++ & Java",
      "Python Programming & Scripting Basics",
      "Data Structures, File Handling & SQL Integration",
      "Guided Mini-Project & Problem Solving",
    ],
  },
  {
    id: "mastering-excel",
    title: "Mastering Excel & Data Analysis",
    category: "Data & Productivity",
    filterGroup: "Accounting & Data",
    description:
      "Go beyond basic spreadsheets with advanced Excel formulas, Pivot Tables, lookup functions, data cleaning, interactive dashboards, and business reporting for banking and corporate roles.",
    duration: "1 Month",
    topicsCount: "4 Topics covered",
    image: "/assets/reference/b04d9e97415764.jpg",
    enrollName: "Mastering Excel & Data Analysis",
    topics: [
      "Advanced Formulas (VLOOKUP, XLOOKUP, INDEX-MATCH, Nested IF)",
      "Data Cleaning, Validation & Conditional Formatting",
      "Pivot Tables, Charts & Interactive Dashboards",
      "Financial & Business Reporting Case Studies",
    ],
  },
  {
    id: "hardware-networking",
    title: "Hardware & Networking",
    category: "IT Infrastructure",
    filterGroup: "Programming & IT",
    description:
      "Practical technical training in computer assembly, hardware diagnostics, OS and driver installation, BIOS configuration, LAN setup, router configuration, and system troubleshooting.",
    duration: "2 Months",
    topicsCount: "5 Topics covered",
    image: "/assets/reference/590df2053aa9c1.jpg",
    enrollName: "Hardware & Networking",
    topics: [
      "PC Components, Assembly & Disassembly",
      "BIOS/UEFI, Windows/Linux OS & Driver Installation",
      "Hardware Diagnostics, Repair & Maintenance",
      "LAN Cabling, IP Addressing & Router Configuration",
      "Network Security, Backup & Troubleshooting Lab",
    ],
  },
  {
    id: "video-editing-photography",
    title: "Video Editing & Photography",
    category: "Media Production",
    filterGroup: "Design & Media",
    description:
      "Learn professional video editing, audio syncing, color grading, motion titles, and digital photography fundamentals for YouTube, commercial promos, and event production.",
    duration: "2 Months",
    topicsCount: "4 Topics covered",
    image: "/assets/reference/6465775ee44b5a.jpg",
    enrollName: "Video Editing & Photography",
    topics: [
      "Camera Fundamentals, Composition & Lighting",
      "Non-Linear Video Editing (Premiere Pro & CapCut)",
      "Color Correction, Audio Mixing & Transitions",
      "Reels, Documentary & Commercial Export Workflows",
    ],
  },
];

const FILTER_GROUPS = [
  "All",
  "Office & Career",
  "Accounting & Data",
  "Design & Media",
  "Programming & IT",
] as const;

export default function Full_computeracademy_courses() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_GROUPS)[number]>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleCourses =
    activeFilter === "All"
      ? ACADEMY_COURSES
      : ACADEMY_COURSES.filter((c) => c.filterGroup === activeFilter);

  return (
    <FaqProvider>
      <DisclosureProvider>
        <section className="relative py-20 bg-[#fafbfc] border-t border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-100 uppercase tracking-wider mb-4">
                {"Pocomat Computer Academy · Pokhara"}
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                {"Our Training "}
                <span className="text-green-600">{"Programs"}</span>
              </h2>
              <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto font-medium">
                {
                  "Explore our expert-led pathways designed for industry competence, government examinations, creative media, and corporate excellence."
                }
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {FILTER_GROUPS.map((group) => {
                const selected = activeFilter === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setActiveFilter(group)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 border ${
                      selected
                        ? "bg-green-600 text-white border-green-600 shadow-sm shadow-green-600/20"
                        : "bg-white text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleCourses.map((course) => {
                const isExpanded = expandedId === course.id;
                return (
                  <div
                    key={course.id}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 hover:border-green-500/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1"
                  >
                    <div className="h-48 w-full overflow-hidden bg-white relative">
                      <img
                        alt={`${course.title} course cover`}
                        className="w-full h-full transition-transform duration-500 ease-out object-cover bg-slate-100 group-hover:scale-105"
                        src={course.image}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-block bg-white/95 backdrop-blur-sm text-green-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-slate-100">
                          {course.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                        {course.title}
                      </h3>
                      <p className="text-slate-500 text-xs mb-4 line-clamp-3 leading-relaxed flex-grow">
                        {course.description}
                      </p>

                      {isExpanded && course.topics && (
                        <ul className="mb-4 space-y-1.5 bg-green-50/60 border border-green-100 rounded-xl p-3 text-xs text-slate-700">
                          {course.topics.map((topic, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-green-600 font-bold">
                                {idx + 1}.
                              </span>
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 mb-4 pt-2 border-t border-slate-50">
                        <span className="flex items-center gap-1">
                          <ReferenceIcon name="e0c9ce7f4a35c9" />
                          {course.duration}
                        </span>
                        <span className="text-slate-300">{"|"}</span>
                        <span className="text-slate-500 font-normal">
                          {course.topicsCount}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-100 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                            {"Package Fee"}
                          </span>
                          <span className="text-sm font-black text-slate-900 tracking-tight">
                            {"Contact For Pricing"}
                          </span>
                        </div>

                        {course.slug ? (
                          <Button
                            className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                            aria-label={`View syllabus for ${course.title}`}
                            onClick={() => navigate(course.slug!)}
                          >
                            <span>{"Syllabus"}</span>
                            <ReferenceIcon name="74e863eceb33f7" />
                          </Button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId(isExpanded ? null : course.id)
                              }
                              className="py-2 px-3 rounded-xl border border-slate-200 hover:border-green-400 text-slate-700 hover:text-green-700 text-xs font-bold transition-colors"
                            >
                              {isExpanded ? "Hide" : "Topics"}
                            </button>
                            <Button
                              className="bg-green-600 hover:bg-green-700 text-white py-2 px-3.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 text-xs font-bold shadow-sm shadow-green-600/10"
                              aria-label={`Enroll in ${course.title}`}
                              onClick={() =>
                                navigate(
                                  `/computeracademy-enroll?course=${encodeURIComponent(
                                    course.enrollName,
                                  )}`,
                                )
                              }
                            >
                              <span>{"Enroll"}</span>
                              <ReferenceIcon name="74e863eceb33f7" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </DisclosureProvider>
    </FaqProvider>
  );
}
