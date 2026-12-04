import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@synthplay/db",
    "@synthplay/i18n",
    "@synthplay/sandbox-security",
    "@synthplay/game-sdk"
  ],
  images: {
    unoptimized: true
  },
  async headers() {
    return [
      {
        source: "/embed/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *" }
        ]
      },
      {
        source: "/arcade/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
          { key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }
        ]
      },
      {
        source: "/games/:file(.*\\.(?:jpg|jpeg|png|webp|svg))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400" }
        ]
      }
    ];
  }
};

export default nextConfig;
