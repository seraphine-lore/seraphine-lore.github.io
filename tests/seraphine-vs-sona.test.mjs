import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('src/pages/seraphine-vs-sona.md');

test('comparison has one canonical content route, existing layout and SEO metadata', () => {
  assert.match(page, /^---\nlayout: \.\.\/layouts\/CharacterLayout\.astro\n/);
  assert.match(page, /^title: "Seraphine vs Sona: Sona 2\.0, Rework & Gameplay Differences"$/m);
  assert.match(page, /^h1: "Seraphine vs Sona — Is Seraphine Sona 2\.0\?"$/m);
  assert.ok(page.match(/^description: "([^"]+)"$/m)[1].length <= 160);
  assert.doesNotMatch(page, /[?&]utm_/);
});

test('historical role claims and actual Sona update cite distinct primary sources', () => {
  for (const slug of ['champion-roadmap-september-2020','patch-10-22-notes','patch-10-23-notes','patch-10-25-notes','quick-gameplay-thoughts-7-9','patch-11-16-notes','patch-13-21-notes','patch-25-19-notes']) {
    assert.ok(page.includes(slug), slug);
  }
  for (const term of ['Stage Presence','Power Chord','Accelerando','High Note','Hymn of Valor','Surround Sound','Aria of Perseverance','Beat Drop','Song of Celerity','Encore','Crescendo']) assert.ok(page.includes(term), term);
  assert.match(page, /Accelerando was added in 2021/);
});

test('inbound links and research directory include comparison', () => {
  assert.ok(researchGroups.flatMap(group => group.entries).some(([slug]) => slug === 'seraphine-vs-sona'));
  for (const slug of ['seraphine','seraphine-abilities','seraphine-faq']) assert.ok(read('src/pages/' + slug + '.md').includes('](/seraphine-vs-sona/)'), slug);
  for (const slug of ['seraphine','seraphine-abilities','seraphine-faq','seraphine-controversy','seraphine-seo']) assert.ok(page.includes('](/' + slug + '/)'), slug);
});
