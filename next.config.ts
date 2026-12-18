import type { NextConfig } from "next";

// Default build runs as a normal Next.js app (Vercel, Render, `next start`) with
// built-in image optimisation. `npm run build:static` produces a plain static
// site in /out for any static host.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStatic ? { output: "export" as const, trailingSlash: true } : {}),
  ...(process.env.ASSET_PREFIX ? { assetPrefix: process.env.ASSET_PREFIX } : {}),
  images: isStatic ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
