import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { prioritySlugs, priorityLabels, researchGroups } from '../src/lib/research-navigation.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const files = readdirSync(new URL('../src/pages/', import.meta.url));
const routes = new Set([...files.map(x => x.replace(/\.(md|astro|mdx)$/, '')), ...Array.from(read('src/data/research.ts').matchAll(/(?:"slug"|\bslug)\s*:\s*["']([^"']+)["']/g), x => x[1]), 'seraphine-youtube']);
const entries = researchGroups.flatMap(g => g.entries.map(e => e[0]));
test('priority destinations and all directory entries resolve to declared routes', () => {
  for (const slug of [...prioritySlugs, ...entries]) assert.ok(routes.has(slug), slug);
  assert.equal(new Set(entries).size, entries.length);
  assert.match(read('scripts/generate-influencer-pages.mjs'), /const indexSlug = 'seraphine-youtube'/);
});
test('every authored top-level markdown article is discoverable through the research directory', () => {
  for (const file of files.filter(x => x.endsWith('.md'))) assert.ok(entries.includes(file.slice(0,-3)), file);
});
test('all eleven locales provide every priority navigation label', () => {
  assert.equal(Object.keys(priorityLabels).length, 11);
  for (const [locale, labels] of Object.entries(priorityLabels)) assert.equal(labels.length, prioritySlugs.length, locale);
});
test('human impact first, without accordions, scripts or new tabs', () => {
  assert.deepEqual(prioritySlugs.slice(0,5), ['seraphine-player-abuse','seraphine-misogyny','seraphine-parasocial-hatred','seraphine-child-safeguarding','seraphine-attention-farming']);
  const header = read('src/components/ResearchQuickLinks.astro').split(') : (')[0];
  assert.doesNotMatch(header, /<details|<button|<script|target="_blank"/);
  assert.match(header, /aria-current=/);
  const directory = read('src/pages/research.astro');
  assert.doesNotMatch(directory, /<details|<button|<script/);
  assert.match(directory, /group\.entries\.map/);
});
test('notice is explicitly project-labelled and avoids the redundant legal footer', () => {
  const notice = read('src/components/InvestigationUpdate.astro');
  assert.match(notice, /PROJECT RED NOTICE/);
  assert.match(notice, /INTELLIGENCE SHARED WITH THE IPI/);
  assert.doesNotMatch(notice, /Project editorial alert|Not an official legal notice/);
});
