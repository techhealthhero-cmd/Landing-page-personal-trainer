import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Hides the "X-Powered-By: Next.js" response header.
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
    // All images ship locally under /public/images. If a future coach's
    // photos live on a CMS or external host instead, add it here, e.g.:
    // remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
