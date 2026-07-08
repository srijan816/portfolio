import type { NextConfig } from "next";

/**
 * Static export so the portfolio can be served by any static host (including
 * the Docker-nginx CloudPanel setup on this VPS).
 * Set EXPORT=1 to produce a static `out/` directory at build time.
 */
const isExport = process.env.EXPORT === "1";

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  trailingSlash: true,
  images: {
    unoptimized: isExport,
  },
  reactStrictMode: true,
};

export default nextConfig;
