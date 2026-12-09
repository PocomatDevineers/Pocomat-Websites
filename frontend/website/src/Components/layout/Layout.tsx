import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return (
    <div className="flex flex-col min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <Suspense
          fallback={
            <div
              className="min-h-[50vh] flex items-center justify-center"
              role="status"
              aria-label="Loading page"
            >
              <span className="w-9 h-9 rounded-full border-4 border-green-100 border-t-green-600 animate-spin" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
