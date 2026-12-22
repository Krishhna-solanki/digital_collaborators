import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Root serves the exact space/artifact website (public/site/index.html) as-is.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/site/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
