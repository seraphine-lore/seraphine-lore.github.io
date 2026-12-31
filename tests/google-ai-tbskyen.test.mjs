import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const dir = 'public/OSINT/gemini/tbskyen-seraphine-2026-12-28/';
const bytes = path => readFileSync(new URL('../' + path, import.meta.url));
const read = path => bytes(path).toString('utf8');
const archive = JSON.parse(read(dir + 'manifest.json'));
const article = read('src/pages/seraphine-gemini.md');
const register = JSON.parse(read('public/OSINT/image-register.json')).files;
const record = read(dir + 'record.md');

test('28 December Google Search and AI Mode evidence keeps the two searches and prompt separate', () => {
  const groups = Object.groupBy(archive.exhibits, entry => entry.query);
  assert.equal(archive.exhibits.length, 9);
  for (const [query, surface, count] of [
    ['seraphine lore tbskyen', 'Google AI Mode', 3],
    ['seraphine tbskyen', 'Google AI Overview', 5],
    ['tbskyen seraphine', 'Google AI Overview', 1]
  ]) {
    assert.equal(groups[query].length, count);
    assert.ok(groups[query].every(entry => entry.surface === surface));
    assert.ok(article.includes('### ' + surface + ' — ' + query));
  }
});

test('all nine post-upload copies match the register, SHA-256 manifest and full-size links', () => {
  assert.equal(new Set(archive.exhibits.map(entry => entry.sha256)).size, 9);
  for (const entry of archive.exhibits) {
    const path = dir + entry.public_filename;
    const url = path.slice('public'.length);
    const file = bytes(path);
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    assert.equal(entry.original_media_type, 'image/png');
    assert.equal(entry.media_type, 'image/webp');
    assert.equal(file.length, entry.bytes);
    assert.equal(createHash('sha256').update(file).digest('hex'), entry.sha256);
    assert.equal(register.find(image => image.path === path)?.sha256, entry.sha256);
    assert.ok(record.includes('(' + entry.public_filename + ')'));
    assert.ok(record.includes(entry.sha256));
    assert.ok(article.includes('href="' + url + '" target="_blank"'));
    assert.ok(article.includes('src="' + url + '"'));
  }
});

test('the homepage, SEO chronology, achievements and TBSkyen generator link to the gallery', () => {
  assert.ok(article.includes('## Google AI cites the TBSkyen investigation'));
  for (const name of ['tbskyen', 'skooch']) assert.ok(article.includes('id="google-ai-cites-our-' + name + '-investigation"'));
  for (const path of ['src/pages/index.astro', 'src/pages/achievements.astro',
    'src/pages/search-rankings.md', 'src/pages/seraphine-seo.md', 'scripts/generate-influencer-pages.mjs']) {
    assert.ok(read(path).includes('seraphine-gemini/#google-ai-cites-our-tbskyen-investigation'), path);
  }
});
