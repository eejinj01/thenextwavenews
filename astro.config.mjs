// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thenextwavenews.com',
  trailingSlash: 'always',
  // /subscribed/ is the post-signup page: noindex, so keep it out of the sitemap too.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/subscribed/') && !page.endsWith('/advertise/thanks/') })],
});
