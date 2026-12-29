import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://teshanss.pages.dev',
  output: 'static',
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
