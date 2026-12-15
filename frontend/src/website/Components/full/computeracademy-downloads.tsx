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
export default function Full_computeracademy_downloads() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen py-16 px-4">
          <div className="max-w-7xl mx-auto mb-12 text-center">
            <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight sm:text-5xl">
              {"Software Downloads"}
            </h1>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              {
                "Get all the essential tools and software you need to kickstart your journey."
              }
            </p>
          </div>
          <div className="text-center py-20 text-slate-400">
            {"No downloads available yet."}
          </div>
        </div>
      </DisclosureProvider>
    </FaqProvider>
  );
}
