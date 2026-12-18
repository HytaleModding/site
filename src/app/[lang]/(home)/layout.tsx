import { homePreview } from "./preview";
import { ViewTransition, type ReactNode } from "react";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";

export const metadata = {
  ...homePreview,

  openGraph: {
    type: "website",
    siteName: "HytaleModding",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "HytaleModding" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;
  return (
    <ViewTransition update="none">
      <HomeLayout
        {...baseOptions(lang)}
        searchToggle={{ enabled: false }}
        className="flex min-h-screen flex-col"
      >
        {children}
      </HomeLayout>
    </ViewTransition>
  );
}
