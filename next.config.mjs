import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "opencollective.com",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
      {
        protocol: "https",
        hostname: "cdn.internal.hytalemodding.dev",
      },
      {
        protocol: "https",
        hostname: "hytalemodding.dev",
      },
      {
        protocol: "https",
        hostname: "cataas.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            // These directives do not affect scripts or styles, so they are
            // safe to enforce without a nonce-based CSP.
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source:
          "/:lang/docs/official-documentation/worldgen/worldgen-tutorial/world-generation-concepts-1",
        destination:
          "/:lang/docs/official-documentation/worldgen/worldgen-tutorial/materials-generation-concepts",
        permanent: true,
      },
      {
        source:
          "/:lang/docs/official-documentation/worldgen/worldgen-tutorial/world-generation-concepts-2",
        destination:
          "/:lang/docs/official-documentation/worldgen/worldgen-tutorial/prop-generation-concepts",
        permanent: true,
      },
      {
        source:
          "/:lang/docs/official-documentation/worldgen/worldgen-tutorial/world-generation-concepts",
        destination:
          "/:lang/docs/official-documentation/worldgen/worldgen-tutorial/density-generation-concepts",
        permanent: true,
      },
      {
        source: "/en/docs/guides/ecs/hytale-ecs",
        destination: "/en/docs/guides/ecs/hytale-ecs-theory",
        permanent: true,
      },
    ];
  },
  cacheComponents: false, // TODO: Improve caching strategy
};

export default withMDX(config);
