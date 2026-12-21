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
  "/abroadstudy-home": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-about": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-green-700 font-bold",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-contact": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-green-700 font-bold",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-destination/europe": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-destination/uk": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-destination/australia": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-destination/canada": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-destination/japan": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-destination/usa": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-downloads": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-enroll": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-language/french": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-language/german": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-language/japanese": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-language/korean": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-news": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-green-700 font-bold",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-preparation/gre": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-preparation/ielts": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-preparation/nat": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
  "/abroadstudy-preparation/pte": [
    "bg-green-600 text-white text-sm",
    "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
    "flex items-center gap-3",
    "bg-white p-1 rounded-md shadow-sm overflow-hidden",
    "h-10 w-auto object-contain rounded-md",
    "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight",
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
    "flex items-center justify-between lg:justify-center h-16 relative",
    "hidden lg:flex items-center gap-8",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-green-700 font-bold",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left bg-green-50 text-green-700 font-bold",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "relative py-5 group",
    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700",
    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "hover:text-green-700 transition text-gray-700 font-medium",
    "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2",
    "lg:hidden flex justify-end w-full",
    "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 ",
    "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0",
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
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all bg-green-50 text-green-700 font-bold",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700",
    "mt-1 mb-1",
    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100",
    "mt-1 space-y-0.5",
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
    "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2",
  ],
};
const rootClasses: Record<string, string> = {
  "/abroadstudy-home":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-about":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-contact":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-destination/europe":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-destination/uk":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-destination/australia":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-destination/canada":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-destination/japan":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-destination/usa":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-downloads":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-enroll":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-language/french":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-language/german":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-language/japanese":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-language/korean":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-news":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-preparation/gre":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-preparation/ielts":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-preparation/nat":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
  "/abroadstudy-preparation/pte":
    "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden",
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
                alt="Pocomat Abroad Logo"
                className={
                  headerClasses[pathname.toLowerCase()]?.[4] ??
                  "h-10 w-auto object-contain rounded-md"
                }
                src="/assets/reference/e2633c79292ed4.jpg"
              />
            </div>
            <span
              className={
                headerClasses[pathname.toLowerCase()]?.[5] ??
                "text-sm sm:text-base lg:text-xl font-semibold text-white tracking-wide leading-tight"
              }
            >
              {"Pocomat "}
              <span
                className={
                  headerClasses[pathname.toLowerCase()]?.[6] ??
                  "hidden sm:inline"
                }
              >
                {"Education Network"}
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
                  <span>{"9856013470 / +977 9806642150"}</span>
                </div>
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[11] ??
                    "flex items-center gap-2"
                  }
                >
                  <ReferenceIcon name="4eea8717873154" />
                  <span>{"pocomatweb@gmail.com"}</span>
                </div>
              </div>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[12] ??
                  "flex items-center gap-3 border-l border-green-500 pl-6"
                }
              >
                <a
                  href="https://www.facebook.com/profile.php?id=100083586661438"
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
              "flex items-center justify-between lg:justify-center h-16 relative"
            }
          >
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[19] ??
                "hidden lg:flex items-center gap-8"
              }
            >
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[20] ??
                  "hover:text-green-700 transition text-green-700 font-bold"
                }
                to="/abroadstudy-home"
              >
                {"Home"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[21] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/abroadstudy-about"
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
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[23] ??
                    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700"
                  }
                  role="button"
                  tabIndex={0}
                  onClick={() => setDropdown(0)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setDropdown(0);
                  }}
                >
                  {"Destinations"}
                </span>
                <div
                  className={(
                    headerClasses[pathname.toLowerCase()]?.[24] ??
                    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible"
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
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/usa"
                  >
                    {"Study in USA"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[26] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/australia"
                  >
                    {"Study in Australia"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[27] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/japan"
                  >
                    {"Study in Japan"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[28] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/canada"
                  >
                    {"Study in Canada"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[29] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/UK"
                  >
                    {"Study in UK"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[30] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/Europe"
                  >
                    {"Study in Europe"}
                  </Link>
                </div>
              </div>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[31] ??
                  "relative py-5 group"
                }
                onMouseEnter={() => setDropdown(1)}
                onMouseLeave={() => setDropdown(null)}
                onFocus={() => setDropdown(1)}
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[32] ??
                    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700"
                  }
                  role="button"
                  tabIndex={0}
                  onClick={() => setDropdown(1)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setDropdown(1);
                  }}
                >
                  {"Test Prep"}
                </span>
                <div
                  className={(
                    headerClasses[pathname.toLowerCase()]?.[33] ??
                    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible"
                  ).replace(
                    "opacity-0 scale-95 invisible",
                    dropdown === 1
                      ? "opacity-100 scale-100 visible"
                      : "opacity-0 scale-95 invisible",
                  )}
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[34] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/ielts"
                  >
                    {"IELTS Preparation"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[35] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/pte"
                  >
                    {"PTE Academic"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[36] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/gre"
                  >
                    {"GRE"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[37] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/nat"
                  >
                    {"NAT"}
                  </Link>
                </div>
              </div>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[38] ??
                  "relative py-5 group"
                }
                onMouseEnter={() => setDropdown(2)}
                onMouseLeave={() => setDropdown(null)}
                onFocus={() => setDropdown(2)}
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[39] ??
                    "cursor-pointer hover:text-green-700 font-medium transition flex items-center gap-1 text-gray-700"
                  }
                  role="button"
                  tabIndex={0}
                  onClick={() => setDropdown(2)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setDropdown(2);
                  }}
                >
                  {"Languages"}
                </span>
                <div
                  className={(
                    headerClasses[pathname.toLowerCase()]?.[40] ??
                    "absolute left-1/2 -translate-x-1/2 top-full w-[260px] bg-white shadow-xl rounded-lg p-3 flex flex-col gap-1 transition-all duration-300 ease-in-out origin-top z-50 border border-gray-100 opacity-0 scale-95 invisible"
                  ).replace(
                    "opacity-0 scale-95 invisible",
                    dropdown === 2
                      ? "opacity-100 scale-100 visible"
                      : "opacity-0 scale-95 invisible",
                  )}
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[41] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/japanese"
                  >
                    {"Japanese Language"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[42] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/german"
                  >
                    {"German Language"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[43] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/korean"
                  >
                    {"Korean Language"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[44] ??
                      "px-4 py-2 rounded-md text-sm transition font-medium text-left text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/french"
                  >
                    {"French Language"}
                  </Link>
                </div>
              </div>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[45] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/abroadstudy-news"
              >
                {"News & Notices"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[46] ??
                  "hover:text-green-700 transition text-gray-700 font-medium"
                }
                to="/abroadstudy-contact"
              >
                {"Contact Us"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[47] ??
                  "bg-amber-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-amber-600 shadow-sm transition ml-2"
                }
                to="/abroadstudy-enroll"
              >
                {"Check Eligibility"}
              </Link>
            </div>
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[48] ??
                "lg:hidden flex justify-end w-full"
              }
            >
              <Button
                className={
                  headerClasses[pathname.toLowerCase()]?.[49] ??
                  "relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-green-50 hover:bg-green-100 transition-colors"
                }
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[50] ??
                    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  }
                ></span>
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[51] ??
                    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  }
                ></span>
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[52] ??
                    "block w-5 h-0.5 bg-green-700 rounded-full transition-all duration-300 "
                  }
                ></span>
              </Button>
            </div>
          </div>
          <div
            className={
              headerClasses[pathname.toLowerCase()]?.[53] ??
              "lg:hidden overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0"
            }
            style={menuOpen ? { maxHeight: "1000px", opacity: 1 } : undefined}
          >
            <div
              className={
                headerClasses[pathname.toLowerCase()]?.[54] ??
                "flex flex-col gap-1 pb-5 pt-3 border-t border-gray-100 mt-1 px-1 overflow-y-auto max-h-[75vh]"
              }
            >
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[55] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all bg-green-50 text-green-700 font-bold"
                }
                to="/abroadstudy-home"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[56] ??
                    "text-green-600"
                  }
                >
                  <ReferenceIcon name="574f90ce301229" />
                </span>
                {"Home"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[57] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/abroadstudy-about"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[58] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="598af9323bd9f0" />
                </span>
                {"About Us"}
              </Link>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[59] ?? "mt-2 mb-1"
                }
              >
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[60] ??
                    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100"
                  }
                >
                  <ReferenceIcon name="bd77a03f2cbd46" />
                  <span>{"Destinations"}</span>
                </div>
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[61] ??
                    "mt-1 space-y-0.5"
                  }
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[62] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/usa"
                  >
                    {"Study in USA"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[63] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/australia"
                  >
                    {"Study in Australia"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[64] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/japan"
                  >
                    {"Study in Japan"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[65] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/canada"
                  >
                    {"Study in Canada"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[66] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/UK"
                  >
                    {"Study in UK"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[67] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-destination/Europe"
                  >
                    {"Study in Europe"}
                  </Link>
                </div>
              </div>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[68] ?? "mt-1 mb-1"
                }
              >
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[69] ??
                    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100"
                  }
                >
                  <ReferenceIcon name="2a9ca101d11a88" />
                  <span>{"Test Preparation"}</span>
                </div>
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[70] ??
                    "mt-1 space-y-0.5"
                  }
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[71] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/ielts"
                  >
                    {"IELTS Preparation"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[72] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/pte"
                  >
                    {"PTE Academic"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[73] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/gre"
                  >
                    {"GRE"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[74] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-preparation/nat"
                  >
                    {"NAT"}
                  </Link>
                </div>
              </div>
              <div
                className={
                  headerClasses[pathname.toLowerCase()]?.[75] ?? "mt-1 mb-1"
                }
              >
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[76] ??
                    "flex items-center gap-2 px-3 py-2 text-green-700 font-bold text-xs uppercase tracking-wider border-b border-green-100"
                  }
                >
                  <ReferenceIcon name="c955d8acb18e0a" />
                  <span>{"Languages"}</span>
                </div>
                <div
                  className={
                    headerClasses[pathname.toLowerCase()]?.[77] ??
                    "mt-1 space-y-0.5"
                  }
                >
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[78] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/japanese"
                  >
                    {"Japanese Language"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[79] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/german"
                  >
                    {"German Language"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[80] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/korean"
                  >
                    {"Korean Language"}
                  </Link>
                  <Link
                    className={
                      headerClasses[pathname.toLowerCase()]?.[81] ??
                      "block pl-8 pr-3 py-2 text-sm rounded-lg transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                    }
                    to="/abroadstudy-language/french"
                  >
                    {"French Language"}
                  </Link>
                </div>
              </div>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[82] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/abroadstudy-news"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[83] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="00ad4ac4780a76" />
                </span>
                {"News & Notices"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[84] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/abroadstudy-downloads"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[85] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="fb1bd5346895bb" />
                </span>
                {"Downloads"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[86] ??
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-gray-600 hover:bg-gray-50 hover:text-green-700"
                }
                to="/abroadstudy-contact"
              >
                <span
                  className={
                    headerClasses[pathname.toLowerCase()]?.[87] ??
                    "text-gray-400"
                  }
                >
                  <ReferenceIcon name="2192fbf5d66fcf" />
                </span>
                {"Contact Us"}
              </Link>
              <Link
                className={
                  headerClasses[pathname.toLowerCase()]?.[88] ??
                  "mx-1 mt-3 bg-amber-500 hover:bg-amber-600 text-white text-center font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                }
                to="/abroadstudy-enroll"
              >
                <ReferenceIcon name="df30c1ec2bfcb4" />
                {"Check Eligibility"}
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
          "flex flex-col min-h-screen bg-slate-50/50 overflow-x-hidden"
        }
      >
        <SectionHeader />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-green-900 text-green-100 border-t border-green-950">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    alt="POCOMAT Abroad"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20"
                    src="/assets/reference/e2633c79292ed4.jpg"
                  />
                  <h3 className="text-xl font-bold text-white">
                    {"POCOMAT Abroad"}
                  </h3>
                </div>
                <p className="text-sm text-green-200 leading-relaxed">
                  {
                    "POCOMAT Abroad is Pokhara's trusted educational consultancy for global study aspirations. We provide expert visa guidance, IELTS/PTE/GRE test preparation, university admission counseling, SOP mentoring, and end-to-end documentation support for students aiming to study in the USA, UK, Canada, Australia, Europe, and Japan. Our certified counselors ensure a smooth transition from Nepal to your dream destination."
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
                      to="/abroadstudy-home"
                    >
                      {"Home"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-about"
                    >
                      {"About Us"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/usa"
                    >
                      {"Destinations"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-preparation/ielts"
                    >
                      {"Test Prep"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-enroll"
                    >
                      {"Check Eligibility"}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  {"Destinations"}
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/uk"
                    >
                      {"Study in UK"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/usa"
                    >
                      {"Study in USA"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/europe"
                    >
                      {"Study in Europe"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/japan"
                    >
                      {"Study in Japan"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/australia"
                    >
                      {"Study in Australia"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-destination/canada"
                    >
                      {"Study in Canada"}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  {"Preparation"}
                </h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-preparation/ielts"
                    >
                      {"IELTS Preparation Matrix"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-preparation/pte"
                    >
                      {"PTE Academic Review"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-amber-400 transition-colors duration-200 block py-0.5"
                      to="/abroadstudy-preparation/gre"
                    >
                      {"GRE Preparation Program"}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">
                  {"Contact Us"}
                </h4>
                <ul className="space-y-2 text-sm text-green-200 mb-5">
                  <li>{"Kathmandu, Nepal"}</li>
                  <li>{"info@pocomatinstitute.com"}</li>
                  <li>{"+977 9806642150"}</li>
                </ul>
                <div className="flex items-center gap-3 mb-6">
                  <a
                    href="https://www.facebook.com/profile.php?id=100083586661438"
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
                    href="mailto:info@pocomatinstitute.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Gmail"
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-green-800 text-green-100 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <ReferenceIcon name="ca3af018ebd3d8" />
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
                "© 2026 Pocomat Education Network Pvt. Ltd. All rights reserved."
              }
            </div>
          </div>
        </footer>
      </div>
    </StudyProvider>
  );
}
