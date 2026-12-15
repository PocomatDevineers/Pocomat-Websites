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
export default function Service({
  selectService,
}: {
  selectService: (id: string | null) => void;
}) {
  const navigate = useNavigate();
  return (
    <>
      <div className="min-h-screen bg-white">
        <section
          data-cms-page="/pocomatdevineers-services?service=website-making"
          className="py-16 md:py-20 max-w-7xl mx-auto px-4"
        >
          <Button
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-green-600 font-medium mb-8 transition-colors"
            onClick={() => selectService(null)}
          >
            <ReferenceIcon name="db04a1284a0d2e" />
            {" Back to All Services"}
          </Button>
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50">
                <ReferenceIcon name="75d0030064b480" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                  {"Website Making"}
                </h2>
                <p className="text-base font-semibold mt-1 text-emerald-700">
                  {"Custom websites that make an impact."}
                </p>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed max-w-3xl mb-8">
              {
                "We build fast, responsive, and SEO-optimized websites tailored to your brand. From simple business sites to dynamic multi-page platforms, every site is crafted with modern technology for peak performance."
              }
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-sm">
                <ReferenceIcon name="4c4c6b6d11beb8" />
                {" Contact For Pricing"}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 text-slate-600 font-medium text-sm border border-slate-200">
                <ReferenceIcon name="48499620ee62f8" />
                {" 5-10 Days"}
              </div>
              <Link
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md transition-all bg-emerald-600 hover:bg-emerald-700"
                to="/pocomatdevineers-enroll"
              >
                {"Get Started "}
                <ReferenceIcon name="3612518526e062" />
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {"What's Included"}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Custom responsive design (mobile, tablet, desktop)"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Up to 5 pages (Home, About, Services, Blog, Contact)"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Contact form integration"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Social media links integration"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Google Maps embed"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Basic SEO setup (meta tags, sitemap)"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Fast hosting setup on your domain"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"Free SSL certificate"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="8bcc41023126ce" />
                    {"1 month free maintenance"}
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {"How We Work"}
                </h3>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                      {"01"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Discovery Call"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "We discuss your business, goals, target audience, and design preferences."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                      {"02"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Wireframing"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "We create a structural layout of your site pages for your approval."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                      {"03"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Design & Develop"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "Our team builds your site with clean code and pixel-perfect design."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                      {"04"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Review & Revise"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "You review the live preview and we make up to 2 rounds of revisions."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold shrink-0">
                      {"05"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Launch & Support"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "We deploy your site and provide 1 month of free post-launch support."
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 md:p-10 text-center text-white">
              <h3 className="text-2xl md:text-3xl font-extrabold mb-3">
                {"Ready to Get Started?"}
              </h3>
              <p className="text-green-100 max-w-lg mx-auto mb-6">
                {
                  "Let's discuss your project and create something amazing together."
                }
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  className="bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition-all shadow-lg inline-flex items-center gap-2"
                  to="/pocomatdevineers-enroll"
                >
                  {"Get a Quote "}
                  <ReferenceIcon name="224763c4bdf9be" />
                </Link>
                <a
                  href="mailto:info@pocomat.com"
                  className="border-2 border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-all inline-flex items-center gap-2"
                >
                  <ReferenceIcon name="6f0040c50922b1" />
                  {" Email Us"}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
