// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://eomecon.com',
  output: 'static',
  redirects: {
    '/zh/projects/xylem-gateway': '/zh/projects/xylem',
    '/en/projects/xylem-gateway': '/en/projects/xylem',
    '/projects/xylem-gateway': '/projects/xylem',
  },
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'zh-HK', 'zh-TW', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
