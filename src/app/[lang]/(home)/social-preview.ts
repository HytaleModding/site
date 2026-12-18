import type { Metadata } from "next";

export function socialPreview(
  url: string,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: "HytaleModding",
      url,
      images: [
        { url: "/og.png", width: 1951, height: 651, alt: "HytaleModding Logo" },
      ],
    },
    twitter: {
      card: "summary",
      images: [{ url: "/apple-icon.png", alt: "HytaleModding Logo" }],
    },
  };
}
