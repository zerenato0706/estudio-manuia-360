// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://estudiomanuia360.com.br',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
