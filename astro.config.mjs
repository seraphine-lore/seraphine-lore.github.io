import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Organisation Pages repository: seraphine-lore/seraphine-lore.github.io.
// This exact repository name publishes at the domain root, not a project subpath.
export default defineConfig({
  site: 'https://seraphine-lore.github.io',
  base: '/',
  trailingSlash: 'always',
  // Retain shared, cacheable external CSS rather than duplicating styles in HTML.
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap()],
  redirects: {
    '/seraphine-is-so-pretty': '/seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin/',
    '/operation-dreamsong': '/seraphine-reddit-censorship/',
    '/seraphine-wikipedia-rollback': '/seraphine-wikipedia-lore-corrections-rollback/',
    '/seraphine-wikipedia-source-filter': '/seraphine-wikipedia-source-filtering-and-editorial-bias/',
    '/investigation': '/seraphine-lore-misinformation-investigation/',
    '/tbskyen-seraphine-hate-is-wildly-disproportionate': '/tbskyen-the-seraphine-hate-is-wildly-disproportionate-part-1/',
    '/tbskyen-seraphine-lore-makes-her-toothless': '/tbskyen-seraphines-lore-makes-her-toothless-part-2/',
    '/tbskyen-seraphine-looks-out-of-place': '/tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3/',
  },
});
