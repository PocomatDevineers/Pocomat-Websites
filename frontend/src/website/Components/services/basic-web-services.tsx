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
          data-cms-page="/pocomatdevineers-services?service=basic-web-services"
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
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-50">
                <ReferenceIcon name="fa4210aa3395a6" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                  {"Basic Web Services"}
                </h2>
                <p className="text-base font-semibold mt-1 text-teal-700">
                  {"Everything your website needs to run."}
                </p>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed max-w-3xl mb-8">
              {
                "We handle the technical foundation so you can focus on your business. Domain registration, hosting, email setup, SSL certificates, and ongoing maintenance — all in one place."
              }
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 text-teal-700 font-bold text-sm">
                <ReferenceIcon name="4c4c6b6d11beb8" />
                {" Contact For Pricing"}
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 text-slate-600 font-medium text-sm border border-slate-200">
                <ReferenceIcon name="48499620ee62f8" />
                {" 1-3 Days"}
              </div>
              <Link
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md transition-all bg-teal-600 hover:bg-teal-700"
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
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Domain name registration & renewal"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Web hosting setup (shared or VPS)"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Professional email setup (yourname@yourdomain.com)"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"SSL certificate installation"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Website migration service"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Regular backups & security updates"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"CMS installation (WordPress, etc.)"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Speed optimization"}
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <ReferenceIcon name="f5db8af6feb325" />
                    {"Monthly maintenance & technical support"}
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {"How We Work"}
                </h3>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 text-xs font-bold shrink-0">
                      {"01"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Consult"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "We assess your current setup and recommend the best solutions."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 text-xs font-bold shrink-0">
                      {"02"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Setup"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {"We configure domains, hosting, emails, and security."}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 text-xs font-bold shrink-0">
                      {"03"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Migrate"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "If needed, we migrate your existing site with zero downtime."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 text-xs font-bold shrink-0">
                      {"04"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Test"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {
                          "We test everything — email delivery, site speed, SSL, forms."
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700 text-xs font-bold shrink-0">
                      {"05"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {"Support"}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {"Ongoing monitoring and technical support as needed."}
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
