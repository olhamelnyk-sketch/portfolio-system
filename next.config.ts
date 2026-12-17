import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Storybook підключає файли відносними шляхами, тому відкривати його треба з /storybook/index.html.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  // Keystatic поки в локальному режимі без пароля, тому на зібраному сайті (Vercel, npm start) адмінку
  // та її API ховаємо: ці адреси віддають 404. У `npm run dev` вони працюють. Прибрати, коли підключимо GitHub.
  async rewrites() {
    const hidden =
      process.env.NODE_ENV === "production"
        ? ["/keystatic/:path*", "/api/keystatic/:path*"].map((source) => ({ source, destination: "/admin-hidden" }))
        : [];
    return { beforeFiles: hidden, afterFiles: [], fallback: [] };
  },
  // Два кореневі layout (сайт і адмінка), тому 404 для невідомих адрес задає app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Головна й сторінки кейсів читають content/work, тож ці файли мають потрапити і в серверні функції.
  outputFileTracingIncludes: { "/": ["./content/work/**"], "/work/*": ["./content/work/**"] },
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
