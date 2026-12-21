import type { NextConfig } from "next";
const basePath = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH || "";
const config: NextConfig = {
  output:"export",
  trailingSlash:true,
  basePath,
  env:{NEXT_PUBLIC_PORTFOLIO_BASE_PATH:basePath},
  images:{unoptimized:true},
};
export default config;
