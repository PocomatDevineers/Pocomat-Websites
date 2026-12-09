import { useState, type FormEvent } from "react";
import { publicPath } from "./api";
import { adminApi, message, type Session } from "./api";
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
      ) : name === "back" ? (
        <>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </>
      ) : name === "send" ? (
        <>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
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
    logo: "/admin/assets/academy-logo.jpg",
  },
  study: {
    base: "/admin-as",
    title: "Abroad Study Admin",
    name: "Abroad Study",
    home: "/abroadstudy-home",
    logo: "/admin/assets/abroad-logo.jpg",
  },
  devineers: {
    base: "/admin-pd",
    title: "POCOMAT Devineers Admin",
    name: "Pocomat Devineers",
    home: "/pocomatdevineers-home",
    logo: "/admin/assets/logo.jpg",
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
  const info = sectionInfo[section],
    [email, setEmail] = useState(""),
    [code, setCode] = useState(""),
    [sent, setSent] = useState(false),
    [delivery, setDelivery] = useState("email"),
    [error, setError] = useState(""),
    [pending, setPending] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      if (sent) {
        const response = await adminApi.post("/verify-otp", {
          email,
          code,
          section,
        });
        onSignedIn(response.data);
      } else {
        const response = await adminApi.post("/request-otp", {
          email,
          section,
        });
        setDelivery(response.data.delivery);
        setSent(true);
      }
    } catch (e) {
      setError(message(e));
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
                  disabled={sent || pending}
                />
              </div>
            </div>
            {sent && (
              <div>
                <label
                  htmlFor="admin-otp"
                  className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  Verification code
                </label>
                <input
                  id="admin-otp"
                  className="w-full px-4 py-2.5 border border-slate-200 dark:border-gray-600 rounded-xl text-sm bg-slate-50 dark:bg-gray-700 dark:text-gray-100 mt-1"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="6-digit code"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                />
                <p className="text-xs text-slate-500 dark:text-gray-400 mt-2">
                  {delivery === "console"
                    ? "Development code: check the server terminal."
                    : "Check your email. Your code expires in 5 minutes."}
                </p>
              </div>
            )}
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
              <LoginIcon name="send" />
              {pending ? "Please wait…" : sent ? "Verify OTP" : "Send OTP"}
            </button>
            {sent && (
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setCode("");
                  setError("");
                }}
                className="w-full text-xs text-slate-500 dark:text-gray-400"
              >
                Change email / request a new code
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
