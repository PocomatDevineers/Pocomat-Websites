import type { ReactNode } from "react";
import AcademyLayout from "@/website/Components/layout/academyLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <AcademyLayout>{children}</AcademyLayout>;
}
