import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Change this to your real domain before deploying.
  site: 'https://www.cmcpolyclinics.com',
  integrations: [sitemap()],
});
