import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const here = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // next/image servește avif/webp din sursele .webp din public/
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    // altfel Turbopack urcă în sus după un package-lock.json din afara repo-ului
    root: here,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
