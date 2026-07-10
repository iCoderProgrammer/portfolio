import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tree-shake barrel imports from these packages so only the used
  // icons / motion primitives ship to the client.
  experimental: {
    optimizePackageImports: ["motion", "lucide-react"],
  },
};

export default nextConfig;