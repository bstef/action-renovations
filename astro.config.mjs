import { defineConfig, fontProviders } from 'astro/config';

// Every page is prerendered to plain HTML in dist/, which Cloudflare Pages serves as is (no adapter).
export default defineConfig({
  site: 'https://actionrenovations.net',
  // Keep the spaces between inline elements; Astro 7's default ('jsx') removes them.
  compressHTML: true,
  // Downloaded from Google when the site is built, then served from our own domain.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [600, 700, 800],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
  ],
});
