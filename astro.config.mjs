import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` to the real domain once it is bought (e.g. https://tellmeprint.ma)
export default defineConfig({
  site: 'https://tellme-website.awrga12electricite.workers.dev',
  integrations: [sitemap()],
});
