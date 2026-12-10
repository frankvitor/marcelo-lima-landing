import path from "node:path";
import type { NextConfig } from "next";

// Raiz do monorepo: os componentes compartilhados ficam em packages/base.
const raiz = path.join(__dirname, "../..");

const nextConfig: NextConfig = {
  transpilePackages: ["@msl/base"],
  outputFileTracingRoot: raiz,
  turbopack: { root: raiz },
};

export default nextConfig;
