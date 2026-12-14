import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { cardSlug } from '../src/lib/social-cards.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('src/pages/seraphine.md');

test('Seraphine pillar targets the character and uses the dedicated article layout', () => {
  assert.match(page, /^---\nlayout: \.\.\/layouts\/CharacterLayout\.astro\n/);
  assert.match(page, /^title: "Seraphine: League of Legends Lore, Songs & Abilities"$/m);
  assert.match(page, /^h1: "Seraphine"$/m);
  const description = page.match(/^description: "([^"]+)"$/m)[1];
  assert.ok(description.length <= 160);
  assert.match(page, /## Who is Seraphine\?/);
  const layout = read('src/layouts/CharacterLayout.astro');
  assert.match(layout, /<SiteLayout[\s\S]*pageType="article"/);
  assert.match(layout, /<h1>\{frontmatter.h1\}<\/h1>/);
  assert.match(layout, /headings.filter\(heading => heading.depth === 2\)/);
  assert.equal(cardSlug('/seraphine/'), 'seraphine');
});

test('Seraphine pillar connects the music catalogue, lore, gameplay and official sources', () => {
  for (const slug of ['seraphine-songs','seraphine-childhood-dreams','seraphine-pop-stars','seraphine-all-the-things-she-said','seraphine-made-me-this-way','seraphine-more','seraphine-champion-theme-song','seraphine-original-lore','seraphine-lore-changes','seraphine-dreamsong','seraphine-elegy','seraphine-skarner','seraphine-abilities','seraphine-skins','seraphine-wild-rift','seraphine-riftbound','seraphine-controversy','seraphine-wiki-corrections','seraphine-ai-hallucinations']) {
    assert.ok(page.includes('](/' + slug + '/)'), slug);
  }
  for (const source of ['https://www.leagueoflegends.com/en-us/champions/seraphine/','https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/','https://wiki.leagueoflegends.com/en-us/Seraphine','https://www.youtube.com/watch?v=3VTkBuxU4yk','https://www.youtube.com/watch?v=O11UcwRctAE']) assert.ok(page.includes(source), source);
  assert.match(page, /<img[^>]+alt="Official Seraphine splash art:/);
  assert.doesNotMatch(page, /[?&]utm_/);
});

test('Seraphine pillar has inbound navigation and reciprocal article links', () => {
  assert.ok(researchGroups.flatMap(group => group.entries).some(([slug]) => slug === 'seraphine'));
  assert.ok(read('src/layouts/SiteLayout.astro').includes("href('seraphine/')"));
  assert.ok(read('src/pages/index.astro').includes("href('seraphine/')"));
  for (const slug of ['seraphine-songs','seraphine-facts','seraphine-faq','seraphine-abilities','seraphine-skins']) {
    assert.ok(read('src/pages/' + slug + '.md').includes('](/seraphine/)'), slug);
  }
});
