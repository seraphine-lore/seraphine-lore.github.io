import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
import { researchGroups } from '../src/lib/research-navigation.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Seraphine Lore has its own canonical article and evidence-led metadata', () => {
  const page = read('src/pages/seraphine-lore.md');
  const title = JSON.parse(page.match(/^title: (.+)$/m)[1]);
  const description = JSON.parse(page.match(/^description: (.+)$/m)[1]);
  assert.deepEqual(searchMetadata('/seraphine-lore/', title, description), { title, description });
  assert.match(title, /^Seraphine Lore — /);
  assert.match(description, /helped Skarner's people by HEARING their suffering and SINGING their ELEGY/);
  assert.match(page, /^layout: \.\.\/layouts\/CharacterLayout\.astro$/m);
  assert.match(page, /## All SIX Seraphine Lore Changes/);
  assert.match(page, /## Seraphine Lore Chronology/);
  for (const source of ['12 October 2020', '29 October 2020', 'Rayla Heide', 'DreamSONG', 'HATRED LEFT UNCHECKED']) assert.ok(page.includes(source), source);
  for (const slug of ['seraphine-original-lore', 'seraphine-helped-brackern-skarner', 'skarner-dreamsong', 'seraphine-lore-changes', 'seraphine-fact-check', 'primary-source-archive']) assert.ok(page.includes('](/' + slug + '/)'), slug);
  assert.doesNotMatch(page, /<!--|-->|[?&]utm_/);
});

test('dedicated lore landing page is discoverable without replacing the original lore route', () => {
  const entries = researchGroups.flatMap(group => group.entries.map(([slug]) => slug));
  for (const slug of ['seraphine-lore', 'seraphine-original-lore']) assert.equal(entries.filter(value => value === slug).length, 1, slug);
  assert.ok(read('src/pages/index.astro').includes("href('seraphine-lore/')"));
  assert.ok(read('src/layouts/SiteLayout.astro').includes("href('seraphine-lore/')"));
  assert.ok(read('src/pages/seraphine.md').includes('](/seraphine-lore/)'));
  assert.ok(read('src/data/research.ts').includes('href="/seraphine-lore/"'));
  assert.ok(read('README.md').includes('https://seraphine-lore.github.io/seraphine-lore/'));
});
