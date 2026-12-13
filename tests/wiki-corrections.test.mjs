import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root));
const dir = 'public/OSINT/Wikipedia/fixes/audio/';
const manifest = JSON.parse(read(dir+'manifest.json'));
const article = read('src/pages/seraphine-wiki-corrections.md').toString();
test('Wiki audio correction exhibits retain original hashes, sizes and article links', () => {
  assert.equal(manifest.captures.length, 8);
  for (const e of manifest.captures) {
    const bytes = read(dir+e.filename);
    assert.equal(bytes.length,e.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),e.sha256);
    assert.equal(bytes.subarray(0,4).toString(),'RIFF');
    assert.equal(bytes.subarray(8,12).toString(),'WEBP');
    assert.ok(article.includes('/OSINT/Wikipedia/fixes/audio/'+e.filename));
  }
});
test('Dedicated Wiki corrections and related articles cross-link', () => {
  for (const page of ['seraphine-corrections','seraphine-audio-trivia']) {
    assert.ok(article.includes('/'+page+'/'));
    assert.ok(read('src/pages/'+page+'.md').toString().includes('/seraphine-wiki-corrections/'));
  }
  assert.ok(article.includes('13:35'));
  assert.ok(article.includes('22:21'));
  assert.ok(article.includes('+3,831 bytes'));
});
