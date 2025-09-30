import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable Next.js development overlay
  devIndicators: {
    buildActivity: false,
    buildActivityPosition: 'bottom-right',
  },
  // Disable Next.js telemetry
  telemetry: false,
  // Disable Next.js powered by header
  poweredByHeader: false,
};

export default nextConfig;
