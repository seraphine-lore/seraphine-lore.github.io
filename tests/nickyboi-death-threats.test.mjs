import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';

const file = path => readFileSync(new URL('../' + path, import.meta.url));
const text = path => file(path).toString('utf8');
const manifest = JSON.parse(text('public/OSINT/nickyboi/death-threats/manifest.json'));
const article = text('src/pages' + manifest.article.slice(0, -1) + '.md');

test('Reddit, Patreon and Google captures match their registered originals and open at full size', () => {
  const register = JSON.parse(text('public/OSINT/image-register.json')).files;
  assert.equal(new Set(manifest.exhibits.map(e => e.sha256)).size, 3);
  for (const exhibit of manifest.exhibits) {
    const bytes = file(exhibit.path);
    assert.equal(bytes.length, exhibit.bytes);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.equal(createHash('sha256').update(bytes).digest('hex'), exhibit.sha256);
    const entries = register.filter(e => e.path === exhibit.path);
    assert.equal(entries.length, 1);
    assert.equal(entries[0].sha256, exhibit.sha256);
    assert.equal(entries[0].originalFilename, exhibit.originalFilename);
    for (const attr of ['href', 'src']) assert.ok(article.includes(attr + '="' + exhibit.path.slice(6) + '"'));
  }
});

test('the article keeps the response, attribution, evidence links and search title together', () => {
  const {title, description} = searchMetadata(manifest.article, '', '');
  assert.equal(title, 'Did Seraphine Fans Send NickyBoi Death Threats?');
  assert.ok(article.includes('h1: "' + title + '"'));
  assert.ok(description.length > 0 && description.length <= 160);
  assert.ok(article.includes('description: "' + description + '"'));
  for (const detail of [manifest.reddit, manifest.query, '4 November 2026', 'I think have some screenshots', 'offered to spend time', '72-hour', 'no publicly verified or archived proof']) {
    assert.ok(article.includes(detail), detail);
  }
  for (const slug of ['nickyboi', 'seraphine-nickyboi', 'seraphine-lore-misinformation-investigation', 'seraphine-gemini', 'search-rankings']) {
    assert.ok(text('src/pages/' + slug + '.md').includes(manifest.article), slug);
  }
});
