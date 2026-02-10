import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  /* config options here */
    output: 'export',
    //  basePath: '/cibi/demoapp', // if deploying at root, keep empty string
    //  assetPrefix: '/cibi/demoapp/', // usually empty for root deployment
      trailingSlash: true,
    //  basePath: '/demo1', // if deploying at root, keep empty string
    //  assetPrefix: '/demo1', // usually empty for root deployment
   images: {

       unoptimized: true,  
  },
  
  eslint: {
    ignoreDuringBuilds: true,
},
};


export default nextConfig;
