"use client";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "@/lib/router";
import { useEffect, useState, type ReactNode } from "react";
import { ManagedCollection } from "../../content/ContentProvider";
import { ReferenceIcon } from "../Common/Icon";
import { Button } from "../Common/Button";
import { ReferenceForm, Input, Textarea, Select } from "../Forms/RequestForm";
// Layout wraps App Router children
import { StudyProvider } from "../Sections/StudyContext";
const headerClasses: Record<string, string[]> = {
  "/computeracademy-home": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "text-green-600",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-about": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-green-700 font-bold",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "text-green-600",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-contact": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-green-700 font-bold",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "text-green-600",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-course/accounting-courses": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-course/database-management": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-course/diploma-computer": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-course/loksewa-computer": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-course/office-reception": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-course/professional-computer": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-courses": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-downloads": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "text-green-600",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-enroll": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-news": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "text-green-600",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/computeracademy-verification": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide",
    "hidden sm:inline",
    "flex items-center gap-4",
    "hidden lg:flex items-center gap-8",
    "flex items-center gap-6",
    "flex items-center gap-2",
    "flex items-center gap-2",
    "flex items-center gap-3 border-l border-green-500 pl-6",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition",
    "bg-white shadow-md sticky top-0 z-50",
    "max-w-7xl mx-auto px-4",
    "flex items-center justify-between md:justify-center h-16 relative",
    "hidden md:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2",
    "h-px bg-gray-100 my-1",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "md:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
    "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mt-2 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold",
    "text-green-600",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "text-gray-400",
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
};
const rootClasses: Record<string, string> = {
  "/computeracademy-home": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-about": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-contact": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-course/accounting-courses":
    "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-course/database-management":
    "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-course/diploma-computer":
    "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-course/loksewa-computer":
    "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-course/office-reception":
    "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-course/professional-computer":
    "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-courses": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-downloads": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-enroll": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-news": "flex flex-col min-h-screen overflow-x-hidden",
  "/computeracademy-verification":
    "flex flex-col min-h-screen overflow-x-hidden",
};
export function SectionHeader() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState<number | null>(null);
  useEffect(() => {
    setMenuOpen(false);
    setDropdown(null);
  }, [pathname]);
  return (
    <>
      <div
        className={
          headerClasses[pathname.toLowerCase()]?.[0] ??
          "bg-green-600 text-white text-sm"
        }
      >
        <div
          className={
            headerClasses[pathname.toLowerCase()]?.[1] ??
            "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center"
          }
        >
          <Link
            className={
              headerClasses[pathname.toLowerCase()]?.[2] ??
              "flex items-center gap-3"
            }
            to="/"
          >
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[3] ??
                "bg-white p-1 rounded-md shadow-sm overflow-hidden"
              }
            >
              <img
                alt="Pocomat Logo"
                className={
                  headerClasses[pathname.toLowerCase()]?.[4] ??
                  "h-10 w-auto object-contain rounded-md"
                }
                src="/assets/reference/ef7d7354fbc9a5.jpg"
              />
            </div>
            <span
              className={
                headerClasses[pathname.toLowerCase()]?.[5] ??
                "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-wide"
              }
            >
              {"POCOMAT "}
              <span
                className={
                  headerClasses[pathname.toLowerCase()]?.[6] ??
                  "hidden sm:inline"
                }
              >
                {"COMPUTER"}
              </span>
            </span>
          </Link>
          <div
            className={
              headerClasses[pathname.toLowerCase()]?.[7] ??
              "flex items-center gap-4"
            }
          >
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[8] ??
                "hidden lg:flex items-center gap-8"
              }
            >
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[9] ??
                  "flex items-center gap-6"
                }
              >
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[10] ??
                    "flex items-center gap-2"
                  }
                >
                  <ReferenceIcon name="bd72a0d56947a4" />
                  <span>{"9856068260 / +977 982-7161010"}</span>
                </div>
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[11] ??
                    "flex items-center gap-2"
                  }
                >
                  <ReferenceIcon name="4eea8717873154" />
                  <span>{"info@pocomat.com"}</span>
                </div>
              </div>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[12] ??
                  "flex items-center gap-3 border-l border-green-500 pl-6"
                }
              >
                <a
                  href="https://www.facebook.com/Pocomat34695"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    headerClasses[pathname.toLowerCase()]?.[13] ??
                    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition"
                  }
                >
                  <ReferenceIcon name="de89929b57b621" />
                </a>
                <a
                  href="https://www.instagram.com/pocomat9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    headerClasses[pathname.toLowerCase()]?.[14] ??
                    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition"
                  }
                >
                  <ReferenceIcon name="2918fa5de2bc21" />
                </a>
                <a
                  href="https://www.tiktok.com/@pocomat9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    headerClasses[pathname.toLowerCase()]?.[15] ??
                    "w-8 h-8 flex items-center justify-center rounded-full bg-green-900 hover:bg-green-400 hover:text-green-900 transition"
                  }
                >
                  <ReferenceIcon name="42825f44ff6a81" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <nav
        className={
          headerClasses[pathname.toLowerCase()]?.[16] ??
          "bg-white shadow-md sticky top-0 z-50"
        }
      >
        <div
          className={
            headerClasses[pathname.toLowerCase()]?.[17] ??
            "max-w-7xl mx-auto px-4"
          }
        >
          <div
            className={
              headerClasses[pathname.toLowerCase()]?.[18] ??
              "flex items-center justify-between md:justify-center h-16 relative"
            }
          >
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[19] ??
                "hidden md:flex items-center gap-8"
              }
            >
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[20] ??
                  "hover:text-green-700 transition text-green-700 font-bold"
                }
                to="/computeracademy-home"
              >
                {"Home"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[21] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/computeracademy-about"
              >
                {"About Us"}
              </Link>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[22] ??
                  "relative py-5 group"
                }
                onMouseEnter={() => setDropdown(0)}
                onMouseLeave={() => setDropdown(null)}
                onFocus={() => setDropdown(0)}
              >
                <Link
                  className={
                    headerClasses[pathname.toLowerCase()]?.[23] ??
                    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700"
                  }
                  to="/computeracademy-courses"
                >
                  {"Courses"}
                </Link>
                <div
                  className={(
                    headerClasses[pathname.toLowerCase()]?.[24] ??
                    "absolute left-1/2 -translate-x-1/2 top-full w-[320px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 max-h-[420px] overflow-y-auto opacity-0 scale-95 invisible"
                  ).replace(
                    "opacity-0 scale-95 invisible",
                    dropdown === 0
                      ? "opacity-100 scale-100 visible"
                      : "opacity-0 scale-95 invisible",
                  )}
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[25] ??
                      "px-4 py-2 rounded-md text-sm font-bold text-green-700 bg-green-50 hover:bg-green-100 transition text-left flex items-center gap-2"
                    }
                    to="/computeracademy-courses"
                  >
                    <ReferenceIcon name="cb09c53e04c447" />
                    {"View All Courses"}
                  </Link>
                  <div
                    className={
                      headerClasses[pathname.toLowerCase()]?.[26] ??
                      "h-px bg-gray-100 my-1"
                    }
                  ></div>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[27] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/professional-computer"
                  >
                    {"Professional Computer Course"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[28] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/diploma-computer"
                  >
                    {"Diploma In Computer Application"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[29] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/accounting-courses"
                  >
                    {"Accounting Courses"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[30] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/database-management"
                  >
                    {"Database Management"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[31] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/loksewa-computer"
                  >
                    {"LokSewa Computer Course"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[32] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/office-reception"
                  >
                    {"Special Office Reception"}
                  </Link>
                </div>
              </div>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[33] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/computeracademy-news"
              >
                {"News & Notices"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[34] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/computeracademy-verification"
              >
                {"Student Verification"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[35] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/computeracademy-downloads"
              >
                {"Downloads"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[36] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/computeracademy-contact"
              >
                {"Contact Us"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[37] ??
                  "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2"
                }
                to="/computeracademy-enroll"
              >
                {"Enroll Now"}
              </Link>
            </div>
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[38] ??
                "md:hidden flex justify-end w-full"
              }
            >
              <Button
                className={
                  headerClasses[pathname.toLowerCase()]?.[39] ??
                  "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                }
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[40] ??
                    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  }
                ></span>
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[41] ??
                    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  }
                ></span>
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[42] ??
                    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  }
                ></span>
              </Button>
            </div>
          </div>
          <div
            className={
              headerClasses[pathname.toLowerCase()]?.[43] ??
              "md:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0"
            }
            style={menuOpen ? { maxHeight: "1000px", opacity: 1 } : undefined}
          >
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[44] ??
                "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]"
              }
            >
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[45] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold"
                }
                to="/computeracademy-home"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[46] ??
                    "text-green-600"
                  }
                >
                  <ReferenceIcon name="574f90ce301229" />
                </span>
                {"Home"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[47] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/computeracademy-about"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[48] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="598af9323bd9f0" />
                </span>
                {"About Us"}
              </Link>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[49] ?? "mt-2 mb-1"
                }
              >
                <Link
                  className={
                    headerClasses[pathname.toLowerCase()]?.[50] ??
                    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100"
                  }
                  to="/computeracademy-courses"
                >
                  <ReferenceIcon name="590a1056c3228f" />
                  <span>{"All Courses"}</span>
                </Link>
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[51] ??
                    "mt-1 space-y-0.5"
                  }
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[52] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/professional-computer"
                  >
                    {"Professional Computer Course"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[53] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/diploma-computer"
                  >
                    {"Diploma In Computer Application"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[54] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/accounting-courses"
                  >
                    {"Accounting Courses"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[55] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/database-management"
                  >
                    {"Database Management"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[56] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/loksewa-computer"
                  >
                    {"LokSewa Computer Course"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[57] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/computeracademy-course/office-reception"
                  >
                    {"Special Office Reception"}
                  </Link>
                </div>
              </div>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[58] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/computeracademy-news"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[59] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="00ad4ac4780a76" />
                </span>
                {"News & Notices"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[60] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/computeracademy-verification"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[61] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="71480806173f80" />
                </span>
                {"Student Verification"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[62] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/computeracademy-downloads"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[63] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="fb1bd5346895bb" />
                </span>
                {"Downloads"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[64] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/computeracademy-contact"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[65] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="2192fbf5d66fcf" />
                </span>
                {"Contact Us"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[66] ??
                  "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                }
                to="/computeracademy-enroll"
              >
                <ReferenceIcon name="cd1210101946d6" />
                {"Enroll Now"}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
export default function SectionLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <StudyProvider>
      <div
        className={
          rootClasses[pathname.toLowerCase()] ||
          "flex flex-col min-h-screen overflow-x-hidden"
        }
      >
        <SectionHeader />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-green-900 text-green-100">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    alt="POCOMAT"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20"
                    src="/assets/reference/ef7d7354fbc9a5.jpg"
                  />
                  <h3 className="text-xl font-bold text-white">
                    {"POCOMAT Computer"}
                  </h3>
                </div>
                <p className="text-sm text-green-200 leading-relaxed">
                  {
                    "POCOMAT Computer is a premier computer training center in Pokhara, offering professional computer courses, diploma programs, accounting training, LokSewa preparation, database management, and office reception courses. We empower learners with quality education and skill-based training for a brighter future."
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
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-home"
                    >
                      {"Home"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-about"
                    >
                      {"About Us"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-home"
                    >
                      {"Courses"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-news"
                    >
                      {"News & Notices"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-verification"
                    >
                      {"Student Verification"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-downloads"
                    >
                      {"Downloads"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-contact"
                    >
                      {"Contact Us"}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  {"Our Courses"}
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-course/professional-computer"
                    >
                      {"Professional Computer Course"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-course/diploma-computer"
                    >
                      {"Diploma In Computer"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-course/accounting-courses"
                    >
                      {"Accounting Courses"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-course/database-management"
                    >
                      {"Database Management"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-course/loksewa-computer"
                    >
                      {"LokSewa Computer"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors"
                      to="/computeracademy-course/office-reception"
                    >
                      {"Special Office Reception"}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  {"Contact Us"}
                </h4>
                <ul className="space-y-3 text-sm text-green-200 mb-5">
                  <li>
                    <p className="text-white font-semibold">
                      {"Location Address"}
                    </p>
                    <p>{"POCOMAT Computer"}</p>
                    <p>{"Computer & Management Training Pvt. Ltd."}</p>
                    <p>{"Pokhara, Nepal"}</p>
                  </li>
                  <li>
                    <p className="text-white font-semibold mt-2">
                      {"Office Hours"}
                    </p>
                    <p>{"Sunday – Friday"}</p>
                    <p>{"7:00 AM – 5:00 PM"}</p>
                  </li>
                  <li>
                    <p className="text-white font-semibold mt-2">
                      {"Get In Touch"}
                    </p>
                    <p>{"Inquiries & Admissions"}</p>
                    <p>{"9856068260"}</p>
                    <p>{"+977 982-7161010"}</p>
                  </li>
                  <li>{"info@pocomat.com"}</li>
                </ul>
                <div className="flex items-center gap-3 mb-6">
                  <a
                    href="https://www.facebook.com/Pocomat34695"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <ReferenceIcon name="a251cae3098dd7" />
                  </a>
                  <a
                    href="https://www.instagram.com/pocomat9/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <ReferenceIcon name="9b96e32d5aef58" />
                  </a>
                  <a
                    href="https://www.tiktok.com/@pocomat9"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <ReferenceIcon name="886d11f39c6376" />
                  </a>
                  <a
                    href="mailto:info@pocomat.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Gmail"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <ReferenceIcon name="ca3af018ebd3d8" />
                  </a>
                  <a
                    href="https://github.com/Pujan059-afk/Pocomat-Backend.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <ReferenceIcon name="f094a6587555ad" />
                  </a>
                </div>
                <Link
                  className="inline-block bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 transition-colors"
                  to="/computeracademy-enroll"
                >
                  {"Enroll Now"}
                </Link>
              </div>
            </div>
            <div className="border-t border-green-800 mt-10 pt-6 text-center text-sm text-green-300">
              {"© 2026 POCOMAT"}
            </div>
          </div>
        </footer>
      </div>
    </StudyProvider>
  );
}
