import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const home = read('src/pages/index.astro');
const component = read('src/components/HomepageResearch.astro');
test('human-impact research follows the homepage heading and precedes the cover and long-form evidence', () => {
  assert.ok(home.indexOf('<h1>') < home.indexOf('<HomepageResearch />'));
  assert.ok(home.indexOf('<HomepageResearch />') < home.indexOf('{hasCover &&'));
  assert.ok(home.indexOf('<HomepageResearch />') < home.indexOf('id="investigation-overview"'));
  assert.ok(home.indexOf('sexual harassment') < home.indexOf('{hasCover &&'));
});
test('six curated categories are ordered and all 27 destinations belong to their directory group', () => {
  const selections = [...component.matchAll(/id: '([^']+)',[^\n]+?slugs: \[([^\]]+)\]/g)];
  assert.deepEqual(selections.map(x => x[1]), ['human-impact','misinformation','lore','corrections','music','evidence']);
  let count = 0;
  for (const [, id, entries] of selections) {
    const group = researchGroups.find(g => g.id === id);
    for (const [, slug] of entries.matchAll(/'([^']+)'/g)) {
      assert.ok(group.entries.some(e => e[0] === slug), slug);
      count++;
    }
  }
  assert.equal(count, 27);
});
test('homepage category links remain visible, same-tab and usable with narrow screens', () => {
  assert.doesNotMatch(component, /<details|<button|<script|target="_blank"/);
  assert.match(component, /min-height: 44px/);
  assert.match(component, /@media\(max-width: 640px\)/);
  assert.match(component, /href\('research'\)/);
  assert.match(component, /labels\.get\(slug\)/);
});
