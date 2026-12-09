import { lazy } from "react";
const Full_abroad_home = lazy(() => import("./Components/full/abroad-home"));
const Full_abroadstudy_about = lazy(
  () => import("./Components/full/abroadstudy-about"),
);
const Full_abroadstudy_contact = lazy(
  () => import("./Components/full/abroadstudy-contact"),
);
const Full_abroadstudy_destination__Europe = lazy(
  () => import("./Components/full/abroadstudy-destination--Europe"),
);
const Full_abroadstudy_destination__UK = lazy(
  () => import("./Components/full/abroadstudy-destination--UK"),
);
const Full_abroadstudy_destination__australia = lazy(
  () => import("./Components/full/abroadstudy-destination--australia"),
);
const Full_abroadstudy_destination__canada = lazy(
  () => import("./Components/full/abroadstudy-destination--canada"),
);
const Full_abroadstudy_destination__japan = lazy(
  () => import("./Components/full/abroadstudy-destination--japan"),
);
const Full_abroadstudy_destination__usa = lazy(
  () => import("./Components/full/abroadstudy-destination--usa"),
);
const Full_abroadstudy_downloads = lazy(
  () => import("./Components/full/abroadstudy-downloads"),
);
const Full_abroadstudy_enroll = lazy(
  () => import("./Components/full/abroadstudy-enroll"),
);
const Full_abroadstudy_language__french = lazy(
  () => import("./Components/full/abroadstudy-language--french"),
);
const Full_abroadstudy_language__german = lazy(
  () => import("./Components/full/abroadstudy-language--german"),
);
const Full_abroadstudy_language__japanese = lazy(
  () => import("./Components/full/abroadstudy-language--japanese"),
);
const Full_abroadstudy_language__korean = lazy(
  () => import("./Components/full/abroadstudy-language--korean"),
);
const Full_abroadstudy_news = lazy(
  () => import("./Components/full/abroadstudy-news"),
);
const Full_abroadstudy_preparation__gre = lazy(
  () => import("./Components/full/abroadstudy-preparation--gre"),
);
const Full_abroadstudy_preparation__ielts = lazy(
  () => import("./Components/full/abroadstudy-preparation--ielts"),
);
const Full_abroadstudy_preparation__nat = lazy(
  () => import("./Components/full/abroadstudy-preparation--nat"),
);
const Full_abroadstudy_preparation__pte = lazy(
  () => import("./Components/full/abroadstudy-preparation--pte"),
);
const Full_academy_home = lazy(() => import("./Components/full/academy-home"));
const Full_computeracademy_about = lazy(
  () => import("./Components/full/computeracademy-about"),
);
const Full_computeracademy_contact = lazy(
  () => import("./Components/full/computeracademy-contact"),
);
const Full_computeracademy_course__accounting_courses = lazy(
  () => import("./Components/full/computeracademy-course--accounting-courses"),
);
const Full_computeracademy_course__database_management = lazy(
  () => import("./Components/full/computeracademy-course--database-management"),
);
const Full_computeracademy_course__diploma_computer = lazy(
  () => import("./Components/full/computeracademy-course--diploma-computer"),
);
const Full_computeracademy_course__loksewa_computer = lazy(
  () => import("./Components/full/computeracademy-course--loksewa-computer"),
);
const Full_computeracademy_course__office_reception = lazy(
  () => import("./Components/full/computeracademy-course--office-reception"),
);
const Full_computeracademy_course__professional_computer = lazy(
  () =>
    import("./Components/full/computeracademy-course--professional-computer"),
);
const Full_computeracademy_courses = lazy(
  () => import("./Components/full/computeracademy-courses"),
);
const Full_computeracademy_downloads = lazy(
  () => import("./Components/full/computeracademy-downloads"),
);
const Full_computeracademy_enroll = lazy(
  () => import("./Components/full/computeracademy-enroll"),
);
const Full_computeracademy_news = lazy(
  () => import("./Components/full/computeracademy-news"),
);
const Full_computeracademy_verification = lazy(
  () => import("./Components/full/computeracademy-verification"),
);
const Full_group = lazy(() => import("./Components/full/group"));
export const fullRoutes = [
  {
    path: "/abroadstudy-home",
    section: "study",
    element: <Full_abroad_home />,
  },
  {
    path: "/abroadstudy-about",
    section: "study",
    element: <Full_abroadstudy_about />,
  },
  {
    path: "/abroadstudy-contact",
    section: "study",
    element: <Full_abroadstudy_contact />,
  },
  {
    path: "/abroadstudy-destination/europe",
    section: "study",
    element: <Full_abroadstudy_destination__Europe />,
  },
  {
    path: "/abroadstudy-destination/uk",
    section: "study",
    element: <Full_abroadstudy_destination__UK />,
  },
  {
    path: "/abroadstudy-destination/australia",
    section: "study",
    element: <Full_abroadstudy_destination__australia />,
  },
  {
    path: "/abroadstudy-destination/canada",
    section: "study",
    element: <Full_abroadstudy_destination__canada />,
  },
  {
    path: "/abroadstudy-destination/japan",
    section: "study",
    element: <Full_abroadstudy_destination__japan />,
  },
  {
    path: "/abroadstudy-destination/usa",
    section: "study",
    element: <Full_abroadstudy_destination__usa />,
  },
  {
    path: "/abroadstudy-downloads",
    section: "study",
    element: <Full_abroadstudy_downloads />,
  },
  {
    path: "/abroadstudy-enroll",
    section: "study",
    element: <Full_abroadstudy_enroll />,
  },
  {
    path: "/abroadstudy-language/french",
    section: "study",
    element: <Full_abroadstudy_language__french />,
  },
  {
    path: "/abroadstudy-language/german",
    section: "study",
    element: <Full_abroadstudy_language__german />,
  },
  {
    path: "/abroadstudy-language/japanese",
    section: "study",
    element: <Full_abroadstudy_language__japanese />,
  },
  {
    path: "/abroadstudy-language/korean",
    section: "study",
    element: <Full_abroadstudy_language__korean />,
  },
  {
    path: "/abroadstudy-news",
    section: "study",
    element: <Full_abroadstudy_news />,
  },
  {
    path: "/abroadstudy-preparation/gre",
    section: "study",
    element: <Full_abroadstudy_preparation__gre />,
  },
  {
    path: "/abroadstudy-preparation/ielts",
    section: "study",
    element: <Full_abroadstudy_preparation__ielts />,
  },
  {
    path: "/abroadstudy-preparation/nat",
    section: "study",
    element: <Full_abroadstudy_preparation__nat />,
  },
  {
    path: "/abroadstudy-preparation/pte",
    section: "study",
    element: <Full_abroadstudy_preparation__pte />,
  },
  {
    path: "/computeracademy-home",
    section: "academy",
    element: <Full_academy_home />,
  },
  {
    path: "/computeracademy-about",
    section: "academy",
    element: <Full_computeracademy_about />,
  },
  {
    path: "/computeracademy-contact",
    section: "academy",
    element: <Full_computeracademy_contact />,
  },
  {
    path: "/computeracademy-course/accounting-courses",
    section: "academy",
    element: <Full_computeracademy_course__accounting_courses />,
  },
  {
    path: "/computeracademy-course/database-management",
    section: "academy",
    element: <Full_computeracademy_course__database_management />,
  },
  {
    path: "/computeracademy-course/diploma-computer",
    section: "academy",
    element: <Full_computeracademy_course__diploma_computer />,
  },
  {
    path: "/computeracademy-course/loksewa-computer",
    section: "academy",
    element: <Full_computeracademy_course__loksewa_computer />,
  },
  {
    path: "/computeracademy-course/office-reception",
    section: "academy",
    element: <Full_computeracademy_course__office_reception />,
  },
  {
    path: "/computeracademy-course/professional-computer",
    section: "academy",
    element: <Full_computeracademy_course__professional_computer />,
  },
  {
    path: "/computeracademy-courses",
    section: "academy",
    element: <Full_computeracademy_courses />,
  },
  {
    path: "/computeracademy-downloads",
    section: "academy",
    element: <Full_computeracademy_downloads />,
  },
  {
    path: "/computeracademy-enroll",
    section: "academy",
    element: <Full_computeracademy_enroll />,
  },
  {
    path: "/computeracademy-news",
    section: "academy",
    element: <Full_computeracademy_news />,
  },
  {
    path: "/computeracademy-verification",
    section: "academy",
    element: <Full_computeracademy_verification />,
  },
  { path: "/", section: "group", element: <Full_group /> },
];
