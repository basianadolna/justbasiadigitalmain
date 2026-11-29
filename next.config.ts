import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  // Standalone static page (unlisted, noindex): public/manychatapp/index.html
  async rewrites() {
    return [{ source: "/manychatapp/", destination: "/manychatapp/index.html" }];
  },
};

export default nextConfig;
