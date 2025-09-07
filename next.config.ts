import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // ✅ Allow production builds to succeed even if there are ESLint errors
    ignoreDuringBuilds: true,
  },
  reactStrictMode: true, // Optional: enables additional checks in development
  swcMinify: true,        // Optional: enables faster builds
};

export default nextConfig;
