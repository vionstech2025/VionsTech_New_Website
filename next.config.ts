import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Emit /products/x/index.html, not /products/x.html next to a /products/x/
  // folder: the web server opens the folder and answers 403.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
