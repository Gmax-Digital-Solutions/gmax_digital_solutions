import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  async redirects() {
    return [
      {
        source: "/case-studies",
        destination: "/guarantee",
        permanent: true,
      },
      {
        source: "/case-studies/:slug*",
        destination: "/guarantee",
        permanent: true,
      },
      {
        source: "/global-locations",
        destination: "/",
        permanent: true,
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
    domains: ["res.cloudinary.com"],
  },
};

export default nextConfig;
