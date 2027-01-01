import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "standalone",
  images: {
    // Smaller pictures, and kept for a month once made.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    dangerouslyAllowSVG: true,
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Product photos brought over from the old shop page.
        protocol: "https",
        hostname: "blogger.googleusercontent.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "ufzwbvsumvkpxxdyclnj.supabase.co",
      },
    ],
  },
};

export default nextConfig;
