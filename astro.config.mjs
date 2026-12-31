import { defineConfig } from 'astro/config';

// Every page is prerendered to plain HTML in dist/, which Cloudflare Pages serves as is (no adapter).
export default defineConfig({
  site: 'https://actionrenovations.net',
  // Keep the spaces between inline elements; Astro 7's default ('jsx') removes them.
  compressHTML: true,
});
