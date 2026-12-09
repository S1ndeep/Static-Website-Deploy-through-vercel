import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    const apex = [{ type: "host", value: "srichanukyaschool\\.com" }] as const;
    return [
      {
        source: "/:page(privacy|privacy-policy)",
        has: [...apex],
        destination: "https://www.srichanukyaschool.com/privacy-policy",
        permanent: true,
      },
      {
        source: "/:page(account-deletion|delete-account)",
        has: [...apex],
        destination: "https://www.srichanukyaschool.com/delete-account",
        permanent: true,
      },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/account-deletion", destination: "/delete-account", permanent: true },
    ];
  },
};

export default nextConfig;
