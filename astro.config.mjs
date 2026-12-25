import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://njolipatrick.com',
  integrations: [mdx(), sitemap(), tailwind()],
  markdown: { shikiConfig: { theme: 'dark-plus' } },
  // The old template pages were public, so send any saved links somewhere useful.
  redirects: {
    '/projects': '/work',
    '/services': '/work',
    '/store': '/',
  },
});
