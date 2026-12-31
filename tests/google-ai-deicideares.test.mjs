import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const bytes = path => readFileSync(new URL('../' + path, import.meta.url));
const text = path => bytes(path).toString('utf8');
const dir = '/OSINT/gemini/deicideares-seraphine-2026-12-31/';
const manifest = JSON.parse(text('public' + dir + 'manifest.json'));
const article = text('src/pages/seraphine-gemini.md');
const anchor = 'google-ai-cites-our-deicideares-investigation';
const hub = '/seraphine-gemini/#' + anchor;

test('both Google results retain the source screenshots, exact query and displayed times', () => {
  const record = text('public' + dir + 'record.md');
  const register = JSON.parse(text('public/OSINT/image-register.json')).files;
  assert.equal(manifest.search_box, 'decideares seraphine');
  assert.equal(manifest.query, 'deicideares seraphine');
  assert.ok(record.includes(manifest.search_box) && record.includes(manifest.query));
  assert.equal(manifest.autocorrection, 'Including results for deicideares seraphine');
  assert.ok(record.includes(manifest.autocorrection) && article.includes(manifest.autocorrection));
  assert.equal(manifest.handle, '@deicideares');
  assert.deepEqual(manifest.exhibits.map(item => item.displayed_time), ['17:43', '17:44']);
  assert.equal(new Set(manifest.exhibits.map(item => item.sha256)).size, 2);
  for (const item of manifest.exhibits) {
    const url = dir + item.public_filename;
    const image = bytes('public' + url);
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.length, item.bytes);
    assert.equal(createHash('sha256').update(image).digest('hex'), item.sha256);
    const rows = register.filter(entry => entry.path === 'public' + url);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].sha256, item.sha256);
    assert.equal(rows[0].originalFilename, item.archive_filename);
    assert.ok(record.includes(item.sha256) && record.includes(item.public_filename));
    assert.ok(article.includes('href="' + url + '"') && article.includes('src="' + url + '"'));
  }
});

test('page-level Search Console observations stay separate from the exact Google search', () => {
  const report = JSON.parse(text('public/OSINT/seo/2026-12-31-deicideares-search-console.json'));
  const dates = report.generativeAi.map(row => row.keys);
  assert.deepEqual(report.dimensions, ['date', 'page']);
  assert.deepEqual(report.queryPageRows, []);
  assert.deepEqual(dates[0], ['2026-12-21', manifest.organic_results[0]]);
  assert.deepEqual(new Set(dates.filter(([date]) => date === '2026-12-29').map(([, url]) => url)), new Set(manifest.ai_source_cards));
  const rankings = text('src/pages/search-rankings.md');
  assert.ok(rankings.includes('id="deicideares-google-first"'));
  assert.ok(rankings.includes(manifest.query) && rankings.includes(manifest.search_box));
});

test('the correction and chronology link back to both project pages and dated records', () => {
  const section = article.split('id="' + anchor + '"')[1].split('<span id=')[0];
  for (const phrase of [manifest.query, 'The Pushback & Correction', 'The Aftermath', '/deicideares/', '/seraphine-deicideares/', '17 December', '26 December', 'DreamSONG', 'champion-insights-seraphine/']) {
    assert.ok(section.includes(phrase), phrase);
  }
  for (const file of ['README.md','src/pages/deicideares.md','src/pages/seraphine-deicideares.md','src/pages/seraphine-fact-check.md','src/pages/seraphine-ai-comparison.md','src/pages/seraphine-corrections.md','src/data/research.ts','src/components/InvestigationUpdate.astro','src/pages/index.astro','src/pages/achievements.astro','src/pages/seraphine-youtube.md']) {
    assert.ok(text(file).includes(hub.slice(1)), file);
  }
});
