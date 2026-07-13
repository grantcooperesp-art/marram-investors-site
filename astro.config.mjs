import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marram-investors.pages.dev',
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
