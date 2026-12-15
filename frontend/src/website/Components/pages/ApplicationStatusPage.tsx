"use client";
// "Check my application": a visitor types the reference they got after sending
// a form, plus the email address they used, and sees where their request is.
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "@/lib/router";
import axios from "axios";
import { checkStatus, type RequestStatus } from "@/website/lib/apiClient/api";

const CONTACT: Record<RequestStatus["section"], string> = {
  academy: "/computeracademy-contact",
  study: "/abroadstudy-contact",
  devineers: "/pocomatdevineers-contact",
};

type Step = { label: string; state: "done" | "current" | "todo" | "stopped" };

// The three steps of the tracker, for each kind of request.
export function stepsFor(status: RequestStatus["status"]): Step[] {
  switch (status) {
    case "pending":
      return [
        { label: "Received", state: "done" },
        { label: "Under review", state: "current" },
        { label: "Decision", state: "todo" },
      ];
    case "accepted":
      return [
        { label: "Received", state: "done" },
        { label: "Reviewed", state: "done" },
        { label: "Accepted", state: "done" },
      ];
    case "rejected":
      return [
        { label: "Received", state: "done" },
        { label: "Reviewed", state: "done" },
        { label: "Not accepted", state: "stopped" },
      ];
    case "received":
      return [
        { label: "Received", state: "done" },
        { label: "Seen by our team", state: "current" },
        { label: "We contact you", state: "todo" },
      ];
    case "seen":
      return [
        { label: "Received", state: "done" },
        { label: "Seen by our team", state: "done" },
        { label: "We contact you", state: "current" },
      ];
  }
}

const MESSAGE: Record<RequestStatus["status"], string> = {
  pending: "Your enrollment is waiting for review. We usually reply within 1–2 working days.",
  accepted: "Congratulations! Your enrollment is accepted. We will contact you about your class.",
  rejected: "Your enrollment could not be accepted this time. Please contact us to find another option.",
  received: "We received your request. Our team will look at it soon.",
  seen: "Our team has seen your request and will contact you soon.",
};

const DOT: Record<Step["state"], string> = {
  done: "bg-green-600 text-white border-green-600",
  current: "bg-white text-green-700 border-green-600 ring-4 ring-green-100",
  todo: "bg-white text-slate-400 border-slate-300",
  stopped: "bg-red-600 text-white border-red-600",
};

export default function ApplicationStatusPage() {
  const [params] = useSearchParams();
  const [reference, setReference] = useState(params.get("ref") || "");
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<RequestStatus | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    setResult(null);
    try {
      setResult(await checkStatus(reference, email));
    } catch (e) {
      setError(
        (axios.isAxiosError(e) && e.response?.data?.message) ||
          "We could not check the status right now. Please try again in a moment.",
      );
    } finally {
      setPending(false);
    }
  }

  const input =
    "w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600";
  return (
    <main className="min-h-screen bg-[#fafbfc] font-sans">
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-extrabold tracking-tight text-slate-900">
            POCOMAT
          </Link>
          <Link to="/" className="text-sm font-semibold text-green-700 hover:underline">
            ← Back to home
          </Link>
        </div>
      </header>
      <section className="max-w-3xl mx-auto px-4 py-14 md:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[2px] text-green-700 mb-3">
          Computer Academy · Abroad Study · Devineers
        </p>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
          Check your <span className="text-green-600">application</span>
        </h1>
        <p className="text-slate-600 mb-10 max-w-xl">
          Enter the reference number you got after sending your form, and the email address you
          used. The reference is also in the receipt email we sent you.
        </p>

        <form
          onSubmit={submit}
          className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm grid gap-5"
        >
          <div>
            <label htmlFor="status-reference" className="block text-sm font-semibold text-slate-800 mb-2">
              Reference number
            </label>
            <input
              id="status-reference"
              className={input + " font-mono"}
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g. 6750f1c2a9b3e4d5f6a7b8c9"
              autoComplete="off"
              spellCheck={false}
              required
              pattern="\s*[a-fA-F0-9]{24}\s*"
              title="The reference has 24 letters and numbers."
              disabled={pending}
            />
          </div>
          <div>
            <label htmlFor="status-email" className="block text-sm font-semibold text-slate-800 mb-2">
              Email address
            </label>
            <input
              id="status-email"
              type="email"
              className={input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="The email you used in the form"
              autoComplete="email"
              required
              disabled={pending}
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-bold px-6 py-3 rounded-xl justify-self-start"
          >
            {pending ? "Checking…" : "Check status"}
          </button>
          {error && (
            <div role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">
              {error}
            </div>
          )}
        </form>

        {result && (
          <section
            aria-label="Application status"
            className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-green-700">
              {result.sectionName}
            </p>
            <h2 className="text-2xl font-extrabold text-slate-950 mt-1">
              {result.kind}
              {result.course ? ": " + result.course : ""}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Sent on{" "}
              {new Date(result.submittedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>

            <ol className="grid grid-cols-3 gap-2 my-8" aria-label="Progress">
              {stepsFor(result.status).map((step, i) => (
                <li key={step.label} className="relative text-center" aria-current={step.state === "current" ? "step" : undefined}>
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className={
                        "absolute top-4 right-1/2 w-full h-0.5 z-0 " +
                        (step.state === "todo" ? "bg-slate-200" : step.state === "stopped" ? "bg-red-300" : "bg-green-500")
                      }
                    />
                  )}
                  <span
                    className={
                      "relative z-10 mx-auto flex items-center justify-center w-9 h-9 rounded-full border-2 text-sm font-bold " +
                      DOT[step.state]
                    }
                  >
                    {step.state === "done" ? "✓" : step.state === "stopped" ? "✕" : i + 1}
                  </span>
                  <span
                    className={
                      "block mt-2 text-xs md:text-sm font-semibold " +
                      (step.state === "todo" ? "text-slate-400" : step.state === "stopped" ? "text-red-700" : "text-slate-800")
                    }
                  >
                    {step.label}
                  </span>
                </li>
              ))}
            </ol>

            <p
              role="status"
              className={
                "rounded-xl p-4 text-sm " +
                (result.status === "rejected"
                  ? "bg-red-50 text-red-800 border border-red-200"
                  : "bg-green-50 text-green-800 border border-green-200")
              }
            >
              {MESSAGE[result.status]}
            </p>
            <Link
              to={CONTACT[result.section]}
              className="inline-block mt-5 text-sm font-bold text-green-700 hover:underline"
            >
              Have a question? Contact {result.sectionName} →
            </Link>
          </section>
        )}
      </section>
    </main>
  );
}
