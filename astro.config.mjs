// @ts-check
import { defineConfig } from 'astro/config';

// Pure static output — ready for Cloudflare Pages (build: `bun run build`, output: `dist`)
export default defineConfig({
  output: 'static',
  compressHTML: true,
});
