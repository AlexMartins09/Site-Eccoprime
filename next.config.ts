import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Posts do blog podem ter imagem de capa em qualquer URL externa,
    // cadastrada livremente no painel /admin.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
