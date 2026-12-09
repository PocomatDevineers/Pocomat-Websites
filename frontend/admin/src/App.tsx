import { useLayoutEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AdminApp from "./AdminApp";
export default function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.title = "POCOMAT Admin";
    const canonical =
      document.querySelector<HTMLLinkElement>("link[rel=canonical]") ||
      document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = new URL(
      pathname,
      import.meta.env.VITE_SITE_URL || "https://pocomat.com",
    ).href;
    if (!canonical.parentNode) document.head.append(canonical);
  }, [pathname]);
  return (
    <Routes>
      <Route path="/admin-ca/*" element={<AdminApp />} />
      <Route path="/admin-as/*" element={<AdminApp />} />
      <Route path="/admin-pd/*" element={<AdminApp />} />
      <Route path="*" element={<Navigate to="/admin-ca/login" replace />} />
    </Routes>
  );
}
