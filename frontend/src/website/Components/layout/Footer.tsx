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
export function Footer() {
  return (
    <footer className="bg-green-900 text-green-100 border-t border-green-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                alt="Web Devineers"
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20"
                src="/assets/reference/83d967bcd38ac6.jpg"
              />
              <h3 className="text-xl font-bold text-white">
                {"Web Devineers"}
              </h3>
            </div>
            <p className="text-sm text-green-200 leading-relaxed">
              {
                "Web Devineers is a full-service digital solutions agency under the Pocomat Group, specializing in web development, UI/UX design, graphic design, SEO optimization, custom app development, and e-commerce solutions. We craft high-performance websites and digital experiences that help businesses grow, engage, and succeed in the modern online landscape."
              }
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              {"Quick Links"}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-home"
                >
                  {"Home"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-about"
                >
                  {"About Us"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-home"
                >
                  {"Courses"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-news"
                >
                  {"News & Notices"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-contact"
                >
                  {"Contact Us"}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              {"Courses"}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-course/web-development"
                >
                  {"Web Development"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-course/ui-ux-design"
                >
                  {"UI/UX Design"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-course/graphic-design"
                >
                  {"Graphic Design"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-course/seo-optimization"
                >
                  {"SEO Optimization"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-course/custom-app-dev"
                >
                  {"Custom App Dev"}
                </Link>
              </li>
              <li>
                <Link
                  className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                  to="/pocomatdevineers-course/ecommerce-solutions"
                >
                  {"E-Commerce Solutions"}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              {"Technologies"}
            </h4>
            <ul className="space-y-2 text-sm text-green-200">
              <li>{"React & Next.js"}</li>
              <li>{"Node.js & Express"}</li>
              <li>{"Python & Django"}</li>
              <li>{"Tailwind CSS"}</li>
              <li>{"MongoDB & PostgreSQL"}</li>
              <li>{"AWS & Cloud"}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              {"Contact Us"}
            </h4>
            <ul className="space-y-2 text-sm text-green-200 mb-5">
              <li>{"Mahendrapool-9, Pokhara"}</li>
              <li>{"devineers@pocomat.com"}</li>
              <li>{"061 - 584695"}</li>
              <li>{"9856068260"}</li>
              <li>{"+977 982-7161010"}</li>
            </ul>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
              >
                <ReferenceIcon name="e6145c87cee4cc" />
              </a>
              <a
                href="https://github.com/Pujan059-afk/Pocomat-Frontend.git"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
              >
                <ReferenceIcon name="f094a6587555ad" />
              </a>
            </div>
            <Link
              className="inline-flex items-center gap-1.5 bg-amber-500 text-white px-4 py-2 rounded-md font-semibold text-xs uppercase tracking-wider hover:bg-amber-600 transition-colors shadow-sm mb-3"
              to="/pocomatdevineers-enroll"
            >
              {"Book Appointment "}
              <ReferenceIcon name="9c54f1efc31c23" />
            </Link>
            <Link
              className="inline-flex items-center gap-1.5 bg-orange-500 text-white px-4 py-2 rounded-md font-semibold text-xs uppercase tracking-wider hover:bg-orange-600 transition-colors shadow-sm"
              to="/computeracademy-home"
            >
              {"Computer Academy "}
              <ReferenceIcon name="9c54f1efc31c23" />
            </Link>
          </div>
        </div>
        <div className="border-t border-green-800 mt-10 pt-6 text-center text-sm text-green-300">
          {
            "© 2026 Web Devineers — A Pocomat Group Company. All rights reserved."
          }
        </div>
      </div>
    </footer>
  );
}
