import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.flujoo.dev" }],
        destination: "https://flujoo.dev/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    qualities: [60, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "durgk3e2l2b6g.cloudfront.net",
      },
       {
        protocol: "https",
        hostname: "cdn.flujoo.dev",
      },
    ],
  },
};

export default nextConfig;
