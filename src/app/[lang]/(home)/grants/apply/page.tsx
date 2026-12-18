import { DiscordEmbed } from "@/components/discord-embed";
import type { Metadata } from "next";
import { FilloutFullScreenEmbed } from "@fillout/react";

export const metadata = {
  title: "Apply for a Grant | HytaleModding",
  description: "Apply for funding through the HytaleModding Grant Program.",
  alternates: { canonical: "/en/grants/apply" },
  openGraph: {
    type: "website",
    url: "/en/grants/apply",
    siteName: "HytaleModding",
  },
} satisfies Metadata;

export default function ApplyPage() {
  return (
    <>
      <DiscordEmbed title={metadata.title} description={metadata.description} />
      <FilloutFullScreenEmbed filloutId="4SS1AuUjYFus" inheritParameters />
    </>
  );
}
