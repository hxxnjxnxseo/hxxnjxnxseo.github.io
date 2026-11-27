import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://hxxnjxnxseo.github.io',
  integrations: [sitemap(), tailwind()],
});
