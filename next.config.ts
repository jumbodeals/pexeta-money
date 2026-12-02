import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www.pexeta.money" }], destination: "https://pexeta.money/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
