import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { CHAMPION_SOURCE, CHAMPION_PORTRAIT, ROOT_CHAMPION_FAVICON, CHAMPION_FAVICON, LEGACY_CHAMPION_FAVICON, championAssetUrls, soundtrackAssetPath, ORIGINAL_AUDIO, OPTIMISED_AUDIO } from '../src/lib/performance-assets.mjs';
const layouts = new URL('../src/layouts/', import.meta.url);

test('all 11 document layouts use the official Seraphine champion portrait favicon resolver', () => {
  const documents = readdirSync(layouts).filter(name => name.endsWith('.astro')).map(name => [name,readFileSync(new URL(name,layouts),'utf8')]).filter(([,source]) => source.includes('<title>'));
  assert.equal(documents.length,11);
  for (const [name,source] of documents) {
    assert.equal((source.match(/<link rel="icon" /g)||[]).length,1,name);
    assert.ok(source.includes('<link rel="icon" type="image/png" sizes="128x128" href={seraphineFaviconUrl} />'),name);
    assert.match(source,/championAssetUrls\(\)/,name);
    assert.ok(!source.includes(CHAMPION_SOURCE),name);
  }
  for (const name of ['SiteLayout.astro','ChineseLayout.astro']) {
    const source = readFileSync(new URL(name,layouts),'utf8');
    assert.match(source, /class="wordmark-icon" src=\{seraphinePortraitUrl\} alt="Seraphine — League of Legends champion icon" width="40" height="40"/, name);
  }
  assert.ok(existsSync(new URL('../public/favicon.svg', import.meta.url)), 'Root favicon remains accessible');
});

test('generated assets are preferred, and missing assets use the established original sources', () => {
  assert.deepEqual(championAssetUrls(() => true), { favicon: '/favicon.png', portrait: '/' + CHAMPION_PORTRAIT });
  assert.deepEqual(championAssetUrls(() => false), { favicon: '/favicon.png', portrait: CHAMPION_SOURCE });
  assert.equal(soundtrackAssetPath(() => true), OPTIMISED_AUDIO);
  assert.equal(soundtrackAssetPath(() => false), ORIGINAL_AUDIO);
  assert.ok(existsSync(new URL('../public/' + ORIGINAL_AUDIO, import.meta.url)));
});

test('legacy root SVG embeds the exact official Seraphine portrait, not the retired S', () => {
  const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
  assert.match(svg, /viewBox="0 0 128 128"/);
  assert.doesNotMatch(svg, /<path\b/);
  const embedded = svg.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)"/);
  assert.ok(embedded, 'Self-contained portrait required');
  const png = Buffer.from(embedded[1], 'base64');
  assert.equal(png.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),128);
  assert.equal(png.readUInt32BE(20),128);
  assert.equal(createHash('sha256').update(png).digest('hex'),'87bfe49f6595aa4b3b002f9768487d5d410badf25dfbb0f7bb54de11b0d50254');
  const generator = readFileSync(new URL('../scripts/prepare-performance-assets.mjs', import.meta.url),'utf8');
  assert.ok(generator.includes("asset('favicon.svg')"));
});

 test('favicon delivery retains native 128x128 portrait and the previous crawl URL', () => {
  assert.equal(CHAMPION_FAVICON, 'images/seraphine-champion-15.13.1-128.png');
  assert.equal(LEGACY_CHAMPION_FAVICON, 'images/seraphine-champion-15.13.1-48.png');
  const generator = readFileSync(new URL('../scripts/prepare-performance-assets.mjs', import.meta.url), 'utf8');
  assert.match(generator, /const favicon = bytes;/);
  assert.match(generator, /writeFileSync\(targets\[1\], favicon\)/);
  assert.match(generator, /writeFileSync\(targets\[2\], legacyFavicon\)/);
});

test('root favicon.ico contains the original 128px Riot portrait', () => {
  const ico = readFileSync(new URL('../public/favicon.ico', import.meta.url));
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 1);
  assert.equal(ico[6], 128);
  assert.equal(ico[7], 128);
  assert.equal(ico.readUInt16LE(12), 32);
  const offset = ico.readUInt32LE(18);
  const length = ico.readUInt32LE(14);
  assert.equal(offset, 22);
  assert.equal(offset + length, ico.length);
  assert.equal(createHash('sha256').update(ico.subarray(offset)).digest('hex'), '87bfe49f6595aa4b3b002f9768487d5d410badf25dfbb0f7bb54de11b0d50254');
});


test('root favicon.png is the primary, original 128px Riot portrait', () => {
  assert.equal(ROOT_CHAMPION_FAVICON, 'favicon.png');
  assert.equal(championAssetUrls().favicon, '/favicon.png');
  const png = readFileSync(new URL('../public/favicon.png', import.meta.url));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 128);
  assert.equal(png.readUInt32BE(20), 128);
  assert.equal(createHash('sha256').update(png).digest('hex'), '87bfe49f6595aa4b3b002f9768487d5d410badf25dfbb0f7bb54de11b0d50254');
  const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
  const embedded = svg.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)"/);
  assert.ok(embedded, 'Self-contained portrait required');
  assert.deepEqual(png, Buffer.from(embedded[1], 'base64'));
});
