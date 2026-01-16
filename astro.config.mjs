import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: 'https://emergency-plumber-northshore-la.com',
  integrations: [sitemap()],
  compressHTML: true,
  prefetch: {
    prefetchAll: true
  },
  build: {
    inlineStylesheets: 'auto'
  },
  vite: {
    build: {
      cssMinify: true
    }
  }
});
