import { DiscordEmbed } from "@/components/discord-embed";
import TownHallsArchive from "@/components/TownHallsArchive";
import { getMessages, Messages } from "@/lib/locale";
import { getTownHallsWithReports } from "@/lib/townhall-reports";
import { deepMerge } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata = {
  title: "Town Halls | HytaleModding",
  description:
    "Watch and explore HytaleModding town halls, community events, and developer discussions.",
  alternates: { canonical: "/townhalls" },
  openGraph: { type: "website", url: "/townhalls", siteName: "HytaleModding" },
} satisfies Metadata;

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const townHalls = await getTownHallsWithReports(lang);
  const baseMessages = getMessages("en");
  const messages =
    lang === "en"
      ? baseMessages
      : (deepMerge(baseMessages, getMessages(lang)) as Messages);

  return (
    <>
      <DiscordEmbed title={metadata.title} description={metadata.description} />
      <TownHallsArchive
        messages={messages.home.townHalls}
        townHalls={townHalls}
      />
    </>
  );
}
