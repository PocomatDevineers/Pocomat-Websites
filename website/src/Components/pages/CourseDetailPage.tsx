import { useParams } from "react-router-dom";
import WebDevelopment from "../courses/web-development";
import UiUxDesign from "../courses/ui-ux-design";
import GraphicDesign from "../courses/graphic-design";
import SeoOptimization from "../courses/seo-optimization";
import CustomAppDev from "../courses/custom-app-dev";
import EcommerceSolutions from "../courses/ecommerce-solutions";
import NotFoundPage from "./NotFoundPage";
const pages = {
  "web-development": WebDevelopment,
  "ui-ux-design": UiUxDesign,
  "graphic-design": GraphicDesign,
  "seo-optimization": SeoOptimization,
  "custom-app-dev": CustomAppDev,
  "ecommerce-solutions": EcommerceSolutions,
};
export default function CourseDetailPage() {
  const { slug } = useParams();
  const Page = pages[slug as keyof typeof pages];
  return Page ? <Page /> : <NotFoundPage />;
}
