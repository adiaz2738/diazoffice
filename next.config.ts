import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Merged into the history post on 2026-11-29.
      {
        source: "/blog/carmel-street-addresses-2026",
        destination: "/blog/why-carmel-never-had-street-addresses",
        permanent: true,
      },
    ];
  },
  experimental: {
    // Needed because the English and Spanish sections have separate root layouts.
    globalNotFound: true,
  },
};

export default nextConfig;
