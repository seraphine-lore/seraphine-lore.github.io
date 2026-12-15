import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { CHAMPION_SOURCE, CHAMPION_PORTRAIT, CHAMPION_FAVICON, championAssetUrls, soundtrackAssetPath, ORIGINAL_AUDIO, OPTIMISED_AUDIO } from '../src/lib/performance-assets.mjs';
const layouts = new URL('../src/layouts/', import.meta.url);

test('all 11 document layouts use the official Seraphine champion portrait favicon resolver', () => {
  const documents = readdirSync(layouts).filter(name => name.endsWith('.astro')).map(name => [name,readFileSync(new URL(name,layouts),'utf8')]).filter(([,source]) => source.includes('<title>'));
  assert.equal(documents.length,11);
  for (const [name,source] of documents) {
    assert.equal((source.match(/<link rel="icon" /g)||[]).length,1,name);
    assert.ok(source.includes('<link rel="icon" type="image/png" href={seraphineFaviconUrl} />'),name);
    assert.match(source,/championAssetUrls\(\)/,name);
    assert.ok(!source.includes(CHAMPION_SOURCE),name);
  }
  for (const name of ['SiteLayout.astro','ChineseLayout.astro']) {
    const source = readFileSync(new URL(name,layouts),'utf8');
    assert.match(source, /class="wordmark-icon" src=\{seraphinePortraitUrl\} alt="Seraphine — League of Legends champion icon" width="40" height="40"/, name);
  }
  assert.ok(existsSync(new URL('../public/favicon.svg', import.meta.url)), 'Original gold favicon retained for rollback');
});

test('generated assets are preferred, and missing assets use the established original sources', () => {
  assert.deepEqual(championAssetUrls(() => true), { favicon: '/' + CHAMPION_FAVICON, portrait: '/' + CHAMPION_PORTRAIT });
  assert.deepEqual(championAssetUrls(() => false), { favicon: CHAMPION_SOURCE, portrait: CHAMPION_SOURCE });
  assert.equal(soundtrackAssetPath(() => true), OPTIMISED_AUDIO);
  assert.equal(soundtrackAssetPath(() => false), ORIGINAL_AUDIO);
  assert.ok(existsSync(new URL('../public/' + ORIGINAL_AUDIO, import.meta.url)));
});
