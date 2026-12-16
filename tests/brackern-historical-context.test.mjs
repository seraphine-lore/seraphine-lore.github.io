import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('historical Clan Ferros context is shared by all eleven document layouts and the homepage', () => {
  const layouts = readdirSync(new URL('../src/layouts/', import.meta.url))
    .filter(name => name.endsWith('.astro'))
    .map(name => [name, read('src/layouts/' + name)])
    .filter(([, content]) => content.includes('<title>'));
  assert.equal(layouts.length, 11);
  for (const [name, content] of layouts) {
    assert.match(content, /import BrackernHistoricalContext from /, name);
    assert.match(content, /<BrackernHistoricalContext\b/, name);
  }
  assert.match(read('src/pages/index.astro'), /<BrackernHistoricalContext\s*\/>/);
  const shared = read('src/components/BrackernHistoricalContext.astro');
  for (const locale of ['en-GB','zh-CN','zh-TW','fr-FR','de-DE','ko-KR','pl-PL','tr-TR','es','pt-BR','vi-VN']) {
    assert.ok(shared.includes('"' + locale + '":'), locale);
  }
  assert.equal((shared.match(/916 AN/g) ?? []).length, 11);
  assert.equal((shared.match(/979 AN/g) ?? []).length, 11);
  assert.match(shared, /63 years apart/);
  assert.match(shared, /seraphine-double-standards\//);
});

test('primary articles distinguish historical extraction, birth dates and the documented attack', () => {
  for (const path of ['src/pages/seraphine-killed-skarners-family.md','src/pages/seraphine-brackern-souls.md','src/pages/seraphine-double-standards.md','src/pages/seraphine-lore-misinformation-investigation.md','src/pages/seraphine-fact-check.md','src/pages/seraphine-lore-misinformation-six-years-later.md','README.md']) {
    const content = read(path);
    assert.match(content, /Clan Ferros/, path);
    assert.match(content, /916 AN/, path);
    assert.match(content, /979 AN/, path);
    assert.match(content, /63 years/, path);
    assert.match(content, /piltover-story-page\.html/, path);
  }
  const comparison = read('src/pages/seraphine-double-standards.md');
  assert.match(comparison, /great-great-aunt Elicia Ferros/);
  assert.match(comparison, /The 63-year interval compares the Wiki's birth dates, not a dated raid/);
  const research = read('src/data/research.ts');
  assert.equal((research.match(/Clan Ferros — the historical exploitation of the Brackern/g) ?? []).length, 8);
});

test('dedicated genocide fact-checks preserve the source chronology and protect false-claim excerpts', () => {
  const seraphine = read('src/pages/seraphine-genocide.md');
  const clan = read('src/pages/clan-ferros-genocide.md');
  for (const source of [seraphine, clan]) {
    assert.match(source, /916 AN/);
    assert.match(source, /979 AN/);
    assert.match(source, /63 years/);
    assert.match(source, /piltover-story-page\.html/);
    assert.match(source, /red-post-collection-amumu-sivir-and\.html/);
  }
  assert.match(seraphine, /description: "Seraphine did not commit the Brackern genocide\./);
  assert.match(seraphine, /<span data-nosnippet="">Seraphine committed genocide against the Brackern\.<\/span>/);
  assert.match(seraphine, /544 likes/);
  assert.match(clan, /do not give the raid an exact AN year/);
  for (const slug of ['seraphine-genocide', 'clan-ferros-genocide']) {
    assert.match(read('src/components/BrackernHistoricalContext.astro'), new RegExp(slug + '/'));
    assert.ok(read('src/lib/research-navigation.mjs').includes("['" + slug + "',"));
  }
});
