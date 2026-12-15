import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const homepage = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');

test('homepage anchors explicitly open safely in a new tab', () => {
  const anchors = [...homepage.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
  assert.ok(anchors.length > 0);
  for (const anchor of anchors) {
    assert.match(anchor, /target="_blank"/);
    assert.match(anchor, /rel="noopener noreferrer"/);
  }
});

test('homepage emphasises historical lore keywords without changing routes', () => {
  assert.match(homepage, /DreamSONG/);
  assert.match(homepage, /\bSONG\b/);
  assert.match(homepage, /\bELEGY\b/);
  assert.match(homepage, /\bHEARD\b/);
  assert.match(homepage, /href\('skarner-dreamsong\/'\)/);
});

test('supplementary source-provenance page is linked from homepage', () => {
  assert.match(homepage, /href\('october-2026-source-provenance\/'\)/);
});


test('homepage links the historical wiki editorial audit alongside creator examinations', () => {
  const section = homepage.split('id="influencer-cross-examinations"')[1]?.split('</section>')[0] ?? '';
  assert.match(section, /href\('seraphine-spideraxe30\/'\)/);
  assert.match(section, /Spideraxe30 — League Wiki/);
});
