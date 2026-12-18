import { DiscordEmbed } from "@/components/discord-embed";
import { socialPreview } from "../social-preview";
import type { Metadata } from "next";
import { ApplyToday } from "./apply-today";
import { ElligibilityRequirements } from "./elligibility-requirements";
import { GrantsHero } from "./hero";
import { WhatWeFund } from "./what-we-fund";

export const metadata = {
  title: "Grant Program | HytaleModding",
  description:
    "The HytaleModding Grant Program funds creators building mods, tools, content packs, and community projects for Hytale.",
  alternates: { canonical: "/en/grants" },
  ...socialPreview("/en/grants"),
} satisfies Metadata;

export default function Home() {
  return (
    <>
      <DiscordEmbed title={metadata.title} description={metadata.description} />
      <GrantsHero />
      <div className="container mx-auto flex flex-col px-4">
        <WhatWeFund />
        <ElligibilityRequirements />
        <ApplyToday />
      </div>
    </>
  );
}
