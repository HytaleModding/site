import { socialPreview } from "../social-preview";
import type { Metadata } from "next";
import { PressContent } from "./press-content";
import { Footer } from "../footer";

export const metadata: Metadata = {
  title: "Press Kit | HytaleModding",
  description:
    "Learn about HytaleModding, download our logos and brand assets, and get in touch with the team.",
  alternates: {
    canonical: "/press",
  },
  ...socialPreview("/press"),
};

export default function PressPage() {
  return (
    <>
      <PressContent />
      <Footer />
    </>
  );
}
