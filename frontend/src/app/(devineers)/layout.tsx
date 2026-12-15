import type { ReactNode } from "react";
import { Layout as DevineersLayout } from "@/website/Components/layout/Layout";

export default function Layout({ children }: { children: ReactNode }) {
  return <DevineersLayout>{children}</DevineersLayout>;
}
