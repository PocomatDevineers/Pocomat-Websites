import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { ContentProvider } from "@/website/content/ContentProvider";
import { SITE_URL } from "@/lib/seo";
import { SmoothScroll } from "@/website/lib/SmoothScroll";
import "@/website/styles/reference.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pocomat Institute - Education Computer & Management Training",
  description:
    "Pocomat Devineers — web development, UI/UX, graphic design, SEO and digital training in Pokhara.",
  icons: {
    icon: "/assets/logo.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#00a63e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
        <div id="root">
          <Suspense fallback={null}>
            <ContentProvider>{children}</ContentProvider>
          </Suspense>
        </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
