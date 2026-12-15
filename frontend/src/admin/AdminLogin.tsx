"use client";
import { useState, type FormEvent } from "react";
import { publicPath, adminApi, message, type Session } from "./api";

export function LoginIcon({
  name,
  size = 16,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      height={size}
      width={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {name === "mail" ? (
        <>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </>
      ) : name === "lock" ? (
        <>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </>
      ) : name === "back" ? (
        <>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </>
      ) : name === "login" ? (
        <>
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </>
      ) : name === "sun" ? (
        <>
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </>
      ) : (
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      )}
    </svg>
  );
}

export const sectionInfo = {
  academy: {
    base: "/admin-ca",
    title: "Computer Academy Admin",
    name: "Computer Academy",
    home: "/computeracademy-home",
    logo: "/assets/academy-logo.jpg",
  },
  study: {
    base: "/admin-as",
    title: "Abroad Study Admin",
    name: "Abroad Study",
    home: "/abroadstudy-home",
    logo: "/assets/abroad-logo.jpg",
  },
  devineers: {
    base: "/admin-pd",
    title: "POCOMAT Devineers Admin",
    name: "Pocomat Devineers",
    home: "/pocomatdevineers-home",
    logo: "/assets/logo.jpg",
  },
};

export type AdminSection = keyof typeof sectionInfo;

export default function AdminLogin({
  section,
  dark,
  toggleTheme,
  onSignedIn,
}: {
  section: AdminSection;
  dark: boolean;
  toggleTheme: () => void;
  onSignedIn: (s: Session) => void;
}) {
  const info = sectionInfo[section];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await adminApi.post("/login", {
        email,
        password,
        section,
      });
      onSignedIn(response.data);
    } catch (err) {
      setError(message(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 flex items-center justify-center p-4 relative">
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 hover:bg-slate-100 dark:hover:bg-gray-600 text-slate-600 dark:text-gray-300 shadow-md transition"
        title={dark ? "Light mode" : "Dark mode"}
      >
        <LoginIcon name={dark ? "sun" : "moon"} />
      </button>
      <div className="w-full max-w-sm">
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-slate-200 dark:border-gray-700 shadow-lg p-8">
          <a
            className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 mb-4 transition-colors"
            href={publicPath("/")}
          >
            <LoginIcon name="back" size={12} /> Back to site
          </a>
          <div className="text-center mb-8">
            <div className="inline-flex bg-green-600 p-2 rounded-xl shadow-sm mb-4">
              <img alt="Pocomat" className="h-10 w-auto" src={info.logo} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-gray-100">
              {info.title}
            </h1>
          </div>
          <form className="space-y-4" onSubmit={submit}>
            <div>
              <label
                htmlFor="admin-email"
                className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Email
              </label>
              <div className="relative mt-1">
                <LoginIcon
                  name="mail"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500"
                />
                <input
                  id="admin-email"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-gray-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 focus:border-green-600 bg-slate-50 dark:bg-gray-700 dark:text-gray-100"
                  placeholder="admin@email.com"
                  required
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={pending}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Password
              </label>
              <div className="relative mt-1">
                <LoginIcon
                  name="lock"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500"
                />
                <input
                  id="admin-password"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 dark:border-gray-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 focus:border-green-600 bg-slate-50 dark:bg-gray-700 dark:text-gray-100"
                  placeholder="Enter your password"
                  required
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={pending}
                />
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-500 text-center">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-bold py-2.5 rounded-xl transition-all shadow-sm shadow-green-600/20 flex items-center justify-center gap-2"
            >
              <LoginIcon name="login" />
              {pending ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
