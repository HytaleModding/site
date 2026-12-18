"use client";

import { usePathname, useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";
import { baseUrl } from "@/lib/config";

function plainText(value: string, limit: number) {
  const chars = Array.from(value.trim().replace(/\s+/g, " "));
  const text =
    chars.length > limit
      ? chars.slice(0, limit - 1).join("") + "…"
      : chars.join("");
  return text.replace(/[\\[\]()*_`~|>]/g, "\\$&");
}

export function DiscordEmbed({
  title,
  description,
}: {
  title: string;
  description?: string | null;
}) {
  const pathname = usePathname();
  const inserted = useRef(false);

  // Emit once in the server-rendered head, even when Next flushes multiple chunks.
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    const url = new URL(baseUrl);
    url.pathname = pathname;
    const heading = `### [${plainText(title, 120)}](${url.href.replaceAll("(", "%28").replaceAll(")", "%29")})`;
    const content = description
      ? heading + "\n" + plainText(description, 350)
      : heading;
    const payload = JSON.stringify({
      component: {
        type: 17,
        components: [
          {
            type: 9,
            components: [{ type: 10, content }],
            accessory: {
              type: 11,
              media: { url: new URL("/apple-icon.png", baseUrl).href },
            },
          },
        ],
      },
    }).replaceAll("<", "\\u003c");
    // Discord limits inline JSON to 3,000 bytes. Leave Open Graph as fallback.
    if (new TextEncoder().encode(payload).length > 3000) return null;
    return (
      <script
        id="discord:component-embed"
        type="application/json"
        dangerouslySetInnerHTML={{ __html: payload }}
      />
    );
  });
  return null;
}
