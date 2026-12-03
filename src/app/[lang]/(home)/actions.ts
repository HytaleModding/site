"use server";

import { Sponsor } from "@/lib/types/sponsor";

type OpenCollectiveMember = {
  MemberId?: unknown;
  name?: unknown;
  image?: unknown;
  website?: unknown;
  profile?: unknown;
  totalAmountDonated?: unknown;
  role?: unknown;
  isActive?: unknown;
};

function toSafeLinkUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  if (!trimmed) return undefined;

  try {
    const url = new URL(trimmed);

    // Only allow absolute http(s) links. This prevents javascript:, data: and
    // other scheme-based injection through third-party API data.
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.toString();
    }
  } catch {
    // Ignore relative or malformed URLs.
  }

  return undefined;
}

function toSafeImageUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  if (!trimmed) return undefined;

  // Allow same-origin paths, but not protocol-relative URLs.
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;

  return toSafeLinkUrl(trimmed);
}

function toFiniteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

export async function getDiscordStats() {
  if (!process.env.INTERNAL_API_TOKEN) {
    if (process.env.NODE_ENV === "development") {
      console.warn("INTERNAL_API_TOKEN is not set.");
      return {
        active_members: 0,
        total_members: 0,
      };
    }
    throw new Error("INTERNAL_API_TOKEN is not set");
  }

  try {
    const response = await fetch(
      "https://api.internal.hytalemodding.guide/guild/stats",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.INTERNAL_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const stats: unknown = await response.json();
    const data =
      typeof stats === "object" && stats !== null
        ? (stats as Record<string, unknown>)
        : {};

    return {
      active_members: toFiniteNumber(data.active_members) ?? 0,
      total_members: toFiniteNumber(data.total_members) ?? 0,
    };
  } catch (error) {
    console.error("Failed to fetch Discord stats:", error);
    throw error;
  }
}

export async function getSponsors(): Promise<Sponsor[]> {
  try {
    const response = await fetch(
      "https://opencollective.com/hytalemodding/members.json",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const payload: unknown = await response.json();
    const members: OpenCollectiveMember[] = Array.isArray(payload)
      ? (payload as OpenCollectiveMember[])
      : [];

    const activeBackers = members.filter(
      (member) => member.role === "BACKER" && member.isActive === true,
    );

    const uniqueBackers = activeBackers.filter(
      (member, index, array) =>
        index ===
        array.findIndex(
          (other) =>
            other.name === member.name && other.profile === member.profile,
        ),
    );

    return uniqueBackers.flatMap((member): Sponsor[] => {
      if (typeof member.name !== "string" || !member.name.trim()) return [];

      const name = member.name.trim();
      const website = toSafeLinkUrl(member.website);
      const profile = toSafeLinkUrl(member.profile);
      const image =
        toSafeImageUrl(member.image) ??
        `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
      const totalAmountDonated = toFiniteNumber(member.totalAmountDonated);

      // Build the response explicitly instead of spreading third-party data,
      // so unexpected fields can never reach the client.
      return [
        {
          MemberId:
            typeof member.MemberId === "string" ? member.MemberId : name,
          name,
          image,
          ...(website ? { website } : {}),
          ...(profile ? { profile } : {}),
          ...(totalAmountDonated !== undefined ? { totalAmountDonated } : {}),
        },
      ];
    });
  } catch (error) {
    console.error("Failed to fetch sponsors:", error);
    throw error;
  }
}
