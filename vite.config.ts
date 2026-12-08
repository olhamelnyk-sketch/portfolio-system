import { defineConfig } from "vite";

// Лише для Storybook (сайт працює на Next.js). Без цього Storybook копіює всю теку public
// у public/storybook, тобто саму в себе, і збірка падає з ERR_FS_CP_EINVAL.
export default defineConfig({
  publicDir: false,
});
