/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // allow all https sources
      },
      {
        protocol: "http",
        hostname: "**", // allow all http sources
      },
      {
        protocol: "https",
        hostname: "cdn3d.iconscout.com", // explicitly allow your 3D icons host
      },
    ],
  },

  // Optional build tolerances
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
