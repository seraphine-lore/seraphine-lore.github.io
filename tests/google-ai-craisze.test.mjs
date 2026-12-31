import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const bytes = path => readFileSync(new URL('../' + path, import.meta.url));
const read = path => bytes(path).toString('utf8');
const dir = '/OSINT/gemini/craisze-seraphine-2026-12-31/';
const evidence = JSON.parse(read('public' + dir + 'manifest.json'));
const page = read('src/pages/seraphine-gemini.md');
const id = 'google-ai-cites-our-craisze-investigation';
const link = '/seraphine-gemini/#' + id;

test('the four Craisze search captures match the archive, record and image register', () => {
  const register = JSON.parse(read('public/OSINT/image-register.json')).files;
  const record = read('public' + dir + 'record.md');
  assert.equal(evidence.exhibits.length, 4);
  assert.equal(new Set(evidence.exhibits.map(x => x.sha256)).size, 4);
  for (const item of evidence.exhibits) {
    assert.equal(item.query, 'craisze seraphine');
    const url = dir + item.public_filename;
    const image = bytes('public' + url);
    assert.equal(image.subarray(8, 12).toString(), 'WEBP');
    assert.equal(image.length, item.bytes);
    assert.equal(createHash('sha256').update(image).digest('hex'), item.sha256);
    const entries = register.filter(entry => entry.path === 'public' + url);
    assert.equal(entries.length, 1);
    assert.equal(entries[0].sha256, item.sha256);
    assert.equal(entries[0].originalFilename, item.archive_filename);
    assert.ok(record.includes(item.sha256) && record.includes(item.public_filename));
    assert.ok(page.includes('href="' + url + '"') && page.includes('src="' + url + '"'));
  }
});

test('Google’s attribution and the two corrections remain linked to the Craisze evidence', () => {
  const section = page.split('id="' + id + '"')[1].split('<span id=')[0];
  for (const text of ['Pushback and fact-checks', 'Craisze Seraphine fact-check', 'blurs biography revisions with original lore', 'conflicts with earlier Riot explanations', '15:35', '/seraphine-lore-changes/', 'champion-insights-seraphine/']) {
    assert.ok(section.includes(text), text);
  }
  for (const file of ['README.md', 'src/pages/craisze.md', 'src/pages/search-rankings.md', 'src/pages/seraphine-lore-misinformation-investigation.md', 'src/data/research.ts']) {
    assert.ok(read(file).includes(link), file);
  }
});
