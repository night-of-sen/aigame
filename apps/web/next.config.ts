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
          { key: "Content-Security-Policy", value: "frame-ancestors *" }
        ]
      }
    ];
  }
};

export default nextConfig;
