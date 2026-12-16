import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statički sajt (folder `out`) za Cloudflare Pages.
  output: "export",
  images: { unoptimized: true },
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
