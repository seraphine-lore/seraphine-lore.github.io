import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const route = '/seraphine-deicideares/';
test('DeicideAres is a separate social-media examination with dated engagement evidence', () => {
  const page = read('src/pages/seraphine-deicideares.md');
  assert.match(page, /evidenceKind: "social-commentary"/);
  for (const value of ['263,300', '14,000', '545', '87', '866', '31 views', '8,494', '1,980', '17-video sample']) assert.ok(page.includes(value), value);
  assert.ok(page.includes('Some people genuinely have no idea how much she clashed with the old lore it’s insane.'));
  assert.ok(page.includes('I do however have the 5 sources of evidence which is still available'));
  assert.ok(page.includes('not displayed'));
  assert.ok(page.includes('/OSINT/seo/2026-12-17-deicideares-public-exchange.md'));
  assert.equal(JSON.parse(read('src/data/videos.json')).length, 17);
});
test('DeicideAres is linked from homepage and shared influencer navigation', () => {
  assert.ok(read('src/pages/index.astro').includes("href('seraphine-deicideares/')"));
  assert.ok(read('src/layouts/InfluencerLayout.astro').includes(route));
  assert.ok(read('src/pages/[slug].astro').includes("href('seraphine-deicideares/')"));
  assert.ok(read('scripts/generate-influencer-pages.mjs').includes(route));
  assert.ok(researchGroups.flatMap(group => group.entries).some(([slug]) => slug === 'seraphine-deicideares'));
  assert.ok(read('src/pages/october-2026-source-provenance.astro').includes(route));
  assert.ok(read('src/pages/seraphine-lore-misinformation-investigation.md').includes(route));
  assert.match(searchMetadata(route, 'Old title', 'Old description').title, /Seraphine Lore: DeicideAres/);
});
