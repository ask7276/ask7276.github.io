import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ask7276.github.io',
  markdown: {
    shikiConfig: { theme: 'github-light', wrap: true }
  }
});
