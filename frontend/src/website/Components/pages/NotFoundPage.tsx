"use client";
import { Link } from "@/lib/router";
import { ROUTES } from "@/website/routes/path";
export default function NotFoundPage() {
  return (
    <section className="py-24 bg-slate-50 text-center">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-extrabold text-slate-950">
          Page not found
        </h1>
        <p className="text-slate-600 mt-4 mb-8">
          The page you requested is unavailable.
        </p>
        <Link
          to={ROUTES.HOME}
          className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-xl"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
