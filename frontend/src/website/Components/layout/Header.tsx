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

const headerClasses: Record<string, string[]> = {
  about: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  contact: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "course-custom-app-dev": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "course-ecommerce-solutions": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "course-graphic-design": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "course-seo-optimization": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "course-ui-ux-design": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "course-web-development": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  courses: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  enroll: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "home-faq-open": [
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  home: [
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "news-open": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  news: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "portfolio-empty": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  portfolio: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  quote: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "service-basic-web-services": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "service-graphic-design": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "service-logo-design": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "service-seo-optimization": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "service-ui-ux-design": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "service-website-making": [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  services: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  team: [
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-green-600 font-bold",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "hover:text-green-600 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "full-abroad-consultation-open": [],
  "full-abroad-home": [],
  "full-abroadstudy-about": [],
  "full-abroadstudy-contact": [],
  "full-abroadstudy-destination--Europe": [],
  "full-abroadstudy-destination--UK": [],
  "full-abroadstudy-destination--australia": [],
  "full-abroadstudy-destination--canada": [],
  "full-abroadstudy-destination--europe": [],
  "full-abroadstudy-destination--japan": [],
  "full-abroadstudy-destination--uk": [],
  "full-abroadstudy-destination--usa": [],
  "full-abroadstudy-downloads": [],
  "full-abroadstudy-enroll": [],
  "full-abroadstudy-language--french": [],
  "full-abroadstudy-language--german": [],
  "full-abroadstudy-language--japanese": [],
  "full-abroadstudy-language--korean": [],
  "full-abroadstudy-news": [],
  "full-abroadstudy-preparation--gre": [],
  "full-abroadstudy-preparation--ielts": [],
  "full-abroadstudy-preparation--nat": [],
  "full-abroadstudy-preparation--pte": [],
  "full-academy-home": [],
  "full-computeracademy-about": [],
  "full-computeracademy-contact": [],
  "full-computeracademy-course--accounting-courses": [],
  "full-computeracademy-course--database-management": [],
  "full-computeracademy-course--diploma-computer": [],
  "full-computeracademy-course--loksewa-computer": [],
  "full-computeracademy-course--office-reception": [],
  "full-computeracademy-course--professional-computer": [],
  "full-computeracademy-courses": [],
  "full-computeracademy-downloads": [],
  "full-computeracademy-enroll": [],
  "full-computeracademy-news": [],
  "full-computeracademy-verification": [],
};
export function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  useEffect(() => {
    setMenuOpen(false);
    setCoursesOpen(false);
  }, [pathname]);
  const pageKey = pathname.includes("/pocomatdevineers-course/")
    ? "course-" + pathname.split("/").pop()
    : pathname.replace("/pocomatdevineers-", "") || "home";
  return (
    <>
      <div className="bg-green-600 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link className="flex items-center gap-3" to="/">
            <img
              alt="Web Devineers Logo"
              className="h-10 w-auto object-contain rounded-lg"
              src="/assets/reference/83d967bcd38ac6.jpg"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-sm sm:text-base lg:text-lg font-bold tracking-wide">
                {"POCOMAT DEVINEERS"}
              </span>
              <span className="text-[9px] sm:text-[10px] text-green-200 font-medium">
                {"A Pocomat Group Company"}
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <ReferenceIcon name="bd72a0d56947a4" />
                  <span>{"9856068260 / +977 982-7161010"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ReferenceIcon name="4eea8717873154" />
                  <span>{"devineers@pocomat.com"}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 border-l border-green-600 pl-6">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-green-800 hover:bg-amber-400 hover:text-green-900 transition"
                >
                  <ReferenceIcon name="ee502b2dbd8dd0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav
        className="bg-white shadow-md sticky top-0 z-50"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between lg:justify-center h-16 relative">
            <div className="hidden lg:flex items-center gap-8">
              <Link
                className={
                  headerClasses[pageKey]?.[0] ??
                  "hover:text-green-600 transition text-green-600 font-bold"
                }
                to="/pocomatdevineers-home"
              >
                {"Home"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[1] ??
                  "hover:text-green-600 transition text-gray-700 font-medium"
                }
                to="/pocomatdevineers-about"
              >
                {"About Us"}
              </Link>
              <div
                className="relative py-5 group"
                onMouseEnter={() => setCoursesOpen(true)}
                onMouseLeave={() => setCoursesOpen(false)}
              >
                <span
                  className={
                    pathname.includes("course")
                      ? "cursor-pointer hover:text-green-600 font-medium transition flex items-center gap-1 text-green-600"
                      : "cursor-pointer hover:text-green-600 font-medium transition flex items-center gap-1 text-gray-700"
                  }
                >
                  {"Courses"}
                </span>
                <div
                  className={
                    "absolute left-1/2 -translate-x-1/2 top-full w-[280px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 " +
                    (coursesOpen
                      ? "opacity-100 scale-100 visible"
                      : "opacity-0 scale-95 invisible")
                  }
                >
                  <Link
                    className={
                      headerClasses[pageKey]?.[2] ??
                      "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2"
                    }
                    to="/pocomatdevineers-courses"
                  >
                    <ReferenceIcon name="1145186bef6d05" />
                    {"View All Courses"}
                  </Link>
                  <div className="h-px bg-gray-100 my-1"></div>
                  <Link
                    className={
                      headerClasses[pageKey]?.[3] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/web-development"
                  >
                    {"Web Development"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[4] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/ui-ux-design"
                  >
                    {"UI/UX Design"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[5] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/graphic-design"
                  >
                    {"Graphic Design"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[6] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/seo-optimization"
                  >
                    {"SEO Optimization"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[7] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/custom-app-dev"
                  >
                    {"Custom App Development"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[8] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/ecommerce-solutions"
                  >
                    {"E-Commerce Solutions"}
                  </Link>
                </div>
              </div>
              <Link
                className={
                  headerClasses[pageKey]?.[9] ??
                  "hover:text-green-600 transition text-gray-700 font-medium"
                }
                to="/pocomatdevineers-services"
              >
                {"Our Services"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[10] ??
                  "hover:text-green-600 transition text-gray-700 font-medium"
                }
                to="/pocomatdevineers-team"
              >
                {"Our Team"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[11] ??
                  "hover:text-green-600 transition text-gray-700 font-medium"
                }
                to="/pocomatdevineers-portfolio"
              >
                {"Our Work"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[12] ??
                  "hover:text-green-600 transition text-gray-700 font-medium"
                }
                to="/pocomatdevineers-news"
              >
                {"News & Notices"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[13] ??
                  "hover:text-green-600 transition text-gray-700 font-medium"
                }
                to="/pocomatdevineers-contact"
              >
                {"Contact Us"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[14] ??
                  "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2"
                }
                to="/pocomatdevineers-enroll"
              >
                {"Enroll Now"}
              </Link>
            </div>
            <div className="lg:hidden flex justify-end w-full">
              <Button
                className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
              >
                <span
                  className="block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  style={
                    menuOpen
                      ? { transform: "translateY(8px) rotate(45deg)" }
                      : undefined
                  }
                ></span>
                <span
                  className="block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  style={menuOpen ? { opacity: 0 } : undefined}
                ></span>
                <span
                  className="block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  style={
                    menuOpen
                      ? { transform: "translateY(-8px) rotate(-45deg)" }
                      : undefined
                  }
                ></span>
              </Button>
            </div>
          </div>
          <div
            className="lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0"
            style={menuOpen ? { maxHeight: "1000px", opacity: 1 } : undefined}
          >
            <div className="flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]">
              <Link
                className={
                  headerClasses[pageKey]?.[15] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold"
                }
                to="/pocomatdevineers-home"
              >
                <span className="text-green-600">
                  <ReferenceIcon name="574f90ce301229" />
                </span>
                {"Home"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[16] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/pocomatdevineers-about"
              >
                <span className="text-gray-400">
                  <ReferenceIcon name="598af9323bd9f0" />
                </span>
                {"About Us"}
              </Link>
              <div className="mt-2 mb-1">
                <div className="flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100">
                  <ReferenceIcon name="2a9ca101d11a88" />
                  <span>{"Courses"}</span>
                </div>
                <div className="mt-1 space-y-0.5">
                  <Link
                    className={
                      headerClasses[pageKey]?.[17] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/web-development"
                  >
                    {"Web Development"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[18] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/ui-ux-design"
                  >
                    {"UI/UX Design"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[19] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/graphic-design"
                  >
                    {"Graphic Design"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[20] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/seo-optimization"
                  >
                    {"SEO Optimization"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[21] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/custom-app-dev"
                  >
                    {"Custom App Development"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pageKey]?.[22] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/pocomatdevineers-course/ecommerce-solutions"
                  >
                    {"E-Commerce Solutions"}
                  </Link>
                </div>
              </div>
              <Link
                className={
                  headerClasses[pageKey]?.[23] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/pocomatdevineers-services"
              >
                <span className="text-gray-400">
                  <ReferenceIcon name="bdbfa4f3cca6af" />
                </span>
                {"Our Services"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[24] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/pocomatdevineers-team"
              >
                <span className="text-gray-400">
                  <ReferenceIcon name="74d5ff76bd46da" />
                </span>
                {"Our Team"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[25] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/pocomatdevineers-portfolio"
              >
                <span className="text-gray-400">
                  <ReferenceIcon name="b41283f086bbf1" />
                </span>
                {"Our Work"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[26] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/pocomatdevineers-news"
              >
                <span className="text-gray-400">
                  <ReferenceIcon name="00ad4ac4780a76" />
                </span>
                {"News & Notices"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[27] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/pocomatdevineers-contact"
              >
                <span className="text-gray-400">
                  <ReferenceIcon name="2192fbf5d66fcf" />
                </span>
                {"Contact Us"}
              </Link>
              <Link
                className={
                  headerClasses[pageKey]?.[28] ??
                  "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                }
                to="/pocomatdevineers-enroll"
              >
                <ReferenceIcon name="df30c1ec2bfcb4" />
                {"Enroll Now"}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
