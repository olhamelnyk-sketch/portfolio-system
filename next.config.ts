import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Storybook підключає файли відносними шляхами, тому відкривати його треба з /storybook/index.html.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
