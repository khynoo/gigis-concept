import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  experimental: {
    // Branded 404 for unmatched URLs (src/app/global-not-found.tsx). Needed
    // because the website and the admin each have their own root layout.
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "gigis-concept.vercel.app" },
    ],
  },
};

export default withPayload(nextConfig);
