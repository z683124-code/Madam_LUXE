import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" }, // Barcha HTTPS rasmlar ruxsati
    ],
  },
};

export default nextConfig;