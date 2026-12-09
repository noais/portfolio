// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://davidferreira.dev',
  // The /get/ pages only redirect to the stores, so keep them out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/(nursling|velko)\/get\/$/.test(page) })],
  vite: {
    plugins: [tailwindcss()],
  },
});
