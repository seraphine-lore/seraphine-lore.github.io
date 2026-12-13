import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
test('IPI notice documents intelligence sharing and ends with integrity', () => {
  const notice = read('src/components/InvestigationUpdate.astro');
  const block = notice.match(/<p><b>P1 — INTELLIGENCE SHARED WITH THE IPI[\s\S]*?<\/p>/)?.[0];
  assert.ok(block);
  for (const text of ['2026-12-05T15:55:52Z', 'seven image exhibits', 'SEXUAL HARASSMENT OF PLAYERS', 'PARASOCIAL HATRED', 'COMMUNITY MISOGYNY', 'MINORS SAFEGUARDING']) assert.ok(block.includes(text), text);
  assert.doesNotMatch(block, /handover|handed over|pending|SEE\. YOU\./i);
  assert.match(block, /<b>INTEGRITY ABOVE ALL\.<\/b><\/p>$/);
  assert.match(read('public/OSINT/2026-12-05-ipi-correspondence.md'), /record of outgoing correspondence/);
});
test('music and press connect the child artwork, historical age, horror archive and player safeguarding', () => {
  for (const slug of ['seraphine-songs','seraphine-childhood-dreams','seraphine-more','seraphine-made-me-this-way','seraphine-heartsong','seraphine-lgbt','press']) {
    const article = read('src/pages/' + slug + '.md');
    for (const phrase of ['child with a guitar','17 in 996 AN','dismember','/seraphine-it-that-sings-skarner-custom-skin/','/seraphine-parasocial-hatred/','/seraphine-player-harassment/','/seraphine-child-safeguarding/']) assert.ok(article.includes(phrase), slug + ': ' + phrase);
  }
  const press = read('src/pages/press.md');
  assert.match(press, /56\.6% of its sample of 182 women, not a Seraphine-specific prevalence estimate/);
});
