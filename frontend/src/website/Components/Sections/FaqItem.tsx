"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
const FaqContext = createContext<{
  open: string | null;
  toggle: (question: string) => void;
} | null>(null);
export function FaqProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <FaqContext.Provider
      value={{
        open,
        toggle: (question) =>
          setOpen((value) => (value === question ? null : question)),
      }}
    >
      {children}
    </FaqContext.Provider>
  );
}
export function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const context = useContext(FaqContext);
  const [local, setLocal] = useState(false);
  const open = context ? context.open === question : local;
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm transition-all duration-200 overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none transition-colors duration-150 select-none group"
        aria-expanded={open}
        onClick={() => (context ? context.toggle(question) : setLocal(!local))}
      >
        <span
          className={`text-base md:text-lg font-bold tracking-tight transition-colors duration-200 ${open ? "text-green-600" : "text-slate-800 group-hover:text-slate-950"}`}
        >
          {question}
        </span>
        <div
          className={`p-1 flex items-center justify-center transition-transform duration-300 ${open ? "rotate-180 text-green-600" : "text-slate-400 group-hover:text-slate-600"}`}
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-xl md:text-2xl stroke-[2.5]"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${open ? "max-h-56 border-t border-slate-100" : "max-h-0"}`}
      >
        <div className="p-5 md:p-6 bg-slate-50/40 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
          {answer}
        </div>
      </div>
    </div>
  );
}
