import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
test('removed correspondence is absent from the public articles and notice source', () => {
  for (const path of ['README.md', 'src/pages/seraphine-reddit-censorship.md', 'src/pages/press.md', 'src/components/InvestigationUpdate.astro', '.github/assets/investigation-update.svg']) {
    const article = read(path);
    assert.doesNotMatch(article, /Investigation correspondence — 3 December 2026|13:41 WIB — Investigation correspondence|P1 — INTELLIGENCE SHARED WITH THE IPI|2026-12-05-ipi-correspondence\.md|I CANNOT BE SILENCED\. I AM ETERNAL\./, path);
  }
  assert.match(read('astro.config.mjs'), /'\/operation-dreamsong': '\/seraphine-reddit-censorship\/'/);
  const home = read('src/pages/index.astro');
  const research = read('src/data/research.ts');
  assert.ok(home.includes('https://www.bbc.com/news/technology-59809774'));
  const start = research.indexOf('"slug": "seraphine-misogyny"');
  assert.ok(research.slice(start, research.indexOf('"sections": [', start)).includes('technology-59809774'));
});
test('music and press connect the child artwork, historical age, horror archive and player safeguarding', () => {
  for (const slug of ['seraphine-songs','seraphine-childhood-dreams','seraphine-more','seraphine-made-me-this-way','seraphine-heartsong','seraphine-lgbt','press']) {
    const article = read('src/pages/' + slug + '.md');
    for (const phrase of ['child with a guitar','17 in 996 AN','dismember','/seraphine-it-that-sings-skarner-custom-skin/','/seraphine-parasocial-hatred/','/seraphine-player-harassment/','/seraphine-child-safeguarding/']) assert.ok(article.includes(phrase), slug + ': ' + phrase);
  }
  const press = read('src/pages/press.md');
  assert.match(press, /56\.6% of its sample of 182 women, not a Seraphine-specific prevalence estimate/);
});
