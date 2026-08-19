import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/marketing-playbook",
        destination: "/",
        // Temporary while the playbook is pulled down; flip to true if permanent.
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
