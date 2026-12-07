import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: "/learning-&-practice-mode",
        destination: "/learning-and-practice-mode",
        statusCode: 301,
      },
      {
        source: "/ai-safety-page",
        destination: "/governance/ai-safety",
        statusCode: 301,
      },
      {
        source: "/resource",
        destination: "/resources",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
