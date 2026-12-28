import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const homepage = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');

test('homepage anchors explicitly open safely in a new tab', () => {
  const anchors = [...homepage.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
  assert.ok(anchors.length > 0);
  for (const anchor of anchors) {
    assert.match(anchor, /target="_blank"/);
    const rel = anchor.match(/rel="([^"]+)"/)?.[1].split(/\s+/) ?? [];
    assert.ok(rel.includes('noopener') && rel.includes('noreferrer'), anchor);
    if (anchor.includes('x.com/NickyBoiYT/')) assert.ok(rel.includes('nofollow'), anchor);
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


test('homepage primary actions prioritise original lore, controversy and misogyny rather than gameplay', () => {
  const actions = homepage.split('<div class="hero-actions">')[1]?.split('</div>')[0] ?? '';
  const priorities = ['seraphine-lore-misinformation-investigation/', 'seraphine-original-lore/', 'seraphine-controversy/', 'seraphine-misogyny/', 'seraphine-player-harassment/'];
  let previous = -1;
  for (const path of priorities) {
    const position = actions.indexOf("href('" + path + "')");
    assert.ok(position > previous, path);
    previous = position;
  }
  assert.doesNotMatch(actions, /seraphine-guide|GAMEPLAY GUIDES/);
});

test('shared footer identifies the precise historical lore dates and wiki editorial audit', () => {
  const layout = readFileSync(new URL('../src/layouts/SiteLayout.astro', import.meta.url), 'utf8');
  assert.match(layout, /Champion Insights — 12 October 2020/);
  assert.match(layout, /Original champion biography — 13 October 2020/);
  assert.match(layout, /All six biography revisions — 29 October 2020/);
  assert.match(layout, /Standing Room Only, 29 October 2020/);
  const group = layout.split('id="footer-misinformation"')[1]?.split('</div>')[0] ?? '';
  assert.match(group, /Spideraxe30 — League Wiki revision record, 29 October 2020/);
});
