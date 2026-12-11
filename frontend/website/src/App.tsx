import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { ContentProvider, ManagedCollection } from "./content/ContentProvider";
function AdminRedirect() {
  useEffect(() => {
    window.location.replace(window.location.href);
  }, []);
  return <div role="status">Opening admin…</div>;
}
import { PageMetadata } from "./seo/PageMetadata";
import { fullRoutes } from "./FullRoutes";
import AcademyLayout from "./Components/layout/academyLayout";
import StudyLayout from "./Components/layout/studyLayout";
import { Layout } from "./Components/layout/Layout";
import { ROUTES } from "./routes/path";
const HomePage = lazy(() => import("./Components/pages/HomePage"));
const AboutPage = lazy(() => import("./Components/pages/AboutPage"));
const CoursesPage = lazy(() => import("./Components/pages/CoursesPage"));
const ServicesPage = lazy(() => import("./Components/pages/ServicesPage"));
const TeamPage = lazy(() => import("./Components/pages/TeamPage"));
const PortfolioPage = lazy(() => import("./Components/pages/PortfolioPage"));
const NewsPage = lazy(() => import("./Components/pages/NewsPage"));
const ContactPage = lazy(() => import("./Components/pages/ContactPage"));
const EnrollmentPage = lazy(() => import("./Components/pages/EnrollmentPage"));
const QuotePage = lazy(() => import("./Components/pages/QuotePage"));
const CourseDetailPage = lazy(
  () => import("./Components/pages/CourseDetailPage"),
);
const ApplicationStatusPage = lazy(
  () => import("./Components/pages/ApplicationStatusPage"),
);
const NotFoundPage = lazy(() => import("./Components/pages/NotFoundPage"));
// List pages whose content can come from the API, e.g. /computeracademy-news.
// The whole path must match, so /computeracademy-course/accounting-courses is not a list.
function managed(element: React.ReactNode, path: string, section: string) {
  const kind = /^\/[a-z]+-(news|downloads|courses)$/.exec(path)?.[1];
  return kind ? (
    <ManagedCollection section={section} kind={kind} fallback={element} />
  ) : (
    element
  );
}
export default function App() {
  const { pathname } = useLocation();
  return (
    <ContentProvider>
      <PageMetadata />
      <Routes>
        <Route
          path="/admin"
          element={<Navigate to="/admin-ca/login" replace />}
        />
        <Route path="/admin-ca/*" element={<AdminRedirect />} />
        <Route path="/admin-as/*" element={<AdminRedirect />} />
        <Route path="/admin-pd/*" element={<AdminRedirect />} />
        {/* Shared by all three websites, so it has its own simple header. */}
        <Route
          path="/application-status"
          element={
            <Suspense fallback={<div role="status">Loading…</div>}>
              <ApplicationStatusPage />
            </Suspense>
          }
        />
        {fullRoutes
          .filter((r) => r.section === "group")
          .map((r) => (
            <Route
              key={r.path}
              path={r.path}
              element={managed(r.element, r.path, r.section)}
            />
          ))}
        <Route element={<AcademyLayout />}>
          {fullRoutes
            .filter((r) => r.section === "academy")
            .map((r) => (
              <Route
                key={r.path}
                path={r.path}
                element={managed(r.element, r.path, r.section)}
              />
            ))}
        </Route>
        <Route element={<StudyLayout />}>
          {fullRoutes
            .filter((r) => r.section === "study")
            .map((r) => (
              <Route
                key={r.path}
                path={r.path}
                element={managed(r.element, r.path, r.section)}
              />
            ))}
        </Route>
        <Route element={<Layout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route
            path={ROUTES.COURSES}
            element={
              <ManagedCollection
                section="devineers"
                kind="courses"
                fallback={<CoursesPage />}
              />
            }
          />
          <Route
            path={ROUTES.SERVICES}
            element={
              <ManagedCollection
                section="devineers"
                kind="services"
                fallback={<ServicesPage />}
              />
            }
          />
          <Route
            path={ROUTES.TEAM}
            element={<TeamPage />}
          />
          <Route
            path={ROUTES.PORTFOLIO}
            element={
              <ManagedCollection
                section="devineers"
                kind="portfolio"
                fallback={<PortfolioPage />}
              />
            }
          />
          <Route
            path={ROUTES.NEWS}
            element={
              <ManagedCollection
                section="devineers"
                kind="news"
                fallback={<NewsPage />}
              />
            }
          />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={ROUTES.ENROLL} element={<EnrollmentPage />} />
          <Route path={ROUTES.QUOTE} element={<QuotePage />} />
          <Route path={ROUTES.COURSE} element={<CourseDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ContentProvider>
  );
}
