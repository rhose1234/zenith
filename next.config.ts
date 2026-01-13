import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**", 
      },
    ],
    // Uncomment this if you want to disable Next.js image optimization
    // unoptimized: true,
  },
};

export default nextConfig;
