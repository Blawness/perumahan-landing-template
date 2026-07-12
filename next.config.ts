import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /* Demo/gallery assets are served from Unsplash. A client delivery that
       moves its assets under public/clients/{slug}/ needs no entry here —
       local images are optimized without an allowlist. */
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
