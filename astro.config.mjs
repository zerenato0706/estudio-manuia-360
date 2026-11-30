// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://estudiomanuia360.com.br',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Páginas que não devem ir para o Google (as noindex).
      filter: (page) => !['/404/', '/contato/obrigado/'].includes(new URL(page).pathname),
    }),
  ],
});
