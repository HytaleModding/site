import { DiscordEmbed } from "@/components/discord-embed";
import { socialPreview } from "../social-preview";
import type { Metadata } from "next";
import { PressContent } from "./press-content";
import { Footer } from "../footer";

export const metadata = {
  title: "Press Kit | HytaleModding",
  description:
    "Learn about HytaleModding, download our logos and brand assets, and get in touch with the team.",
  alternates: {
    canonical: "/press",
  },
  ...socialPreview("/press"),
} satisfies Metadata;

export default function PressPage() {
  return (
    <>
      <DiscordEmbed title={metadata.title} description={metadata.description} />
      <PressContent />
      <Footer />
    </>
  );
}
