// next.config.js  (ya next.config.ts)
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",  // regular unsplash bhi add kar lo
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",      // wildcard — sabhi unsplash subdomains
      },
    ],
  },
};

module.exports = nextConfig;