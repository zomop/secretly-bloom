import type { NextConfig } from "next";

// GitHub Pages serves the site under /secretly-bloom/; Vercel serves it at root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
