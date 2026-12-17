import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Storybook підключає файли відносними шляхами, тому відкривати його треба з /storybook/index.html.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  // Keystatic у GitHub-режимі локально відкривається з 127.0.0.1, а не з localhost.
  allowedDevOrigins: ["127.0.0.1"],
  // Два кореневі layout (сайт і адмінка), тому 404 для невідомих адрес задає app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Головна й сторінки кейсів читають content/work, тож ці файли мають потрапити і в серверні функції.
  outputFileTracingIncludes: { "/": ["./content/work/**"], "/work": ["./content/work/**"], "/work/*": ["./content/work/**"] },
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
