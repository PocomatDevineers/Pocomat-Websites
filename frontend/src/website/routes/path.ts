export const ROUTES = {
  HOME: "/pocomatdevineers-home",
  ABOUT: "/pocomatdevineers-about",
  COURSES: "/pocomatdevineers-courses",
  SERVICES: "/pocomatdevineers-services",
  TEAM: "/pocomatdevineers-team",
  PORTFOLIO: "/pocomatdevineers-portfolio",
  NEWS: "/pocomatdevineers-news",
  CONTACT: "/pocomatdevineers-contact",
  ENROLL: "/pocomatdevineers-enroll",
  QUOTE: "/pocomatdevineers-quote",
  COURSE: "/pocomatdevineers-course/:slug",
};
export const coursePath = (slug: string) => `/pocomatdevineers-course/${slug}`;
