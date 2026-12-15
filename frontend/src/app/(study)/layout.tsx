import type { ReactNode } from "react";
import StudyLayout from "@/website/Components/layout/studyLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <StudyLayout>{children}</StudyLayout>;
}
