import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [{ source: "/journey", destination: "/experience", permanent: true }];
  },
};
export default config;
