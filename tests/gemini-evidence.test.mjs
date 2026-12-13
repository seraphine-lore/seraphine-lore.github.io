import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const dir = new URL('../public/OSINT/gemini/2026-12-12/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('manifest.json', dir), 'utf8'));
const article = readFileSync(new URL('../src/pages/seraphine-gemini.md', import.meta.url), 'utf8');
const record = readFileSync(new URL('record.md', dir), 'utf8');
test('all ten original Gemini exhibits match the registered bytes and WebP signature', () => {
  assert.equal(manifest.exhibits.length, 10);
  assert.equal(new Set(manifest.exhibits.map(e => e.original_filename)).size, 10);
  for (const e of manifest.exhibits) {
    const bytes = readFileSync(new URL(e.public_filename, dir));
    assert.equal(bytes.length, e.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), e.sha256);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.ok(record.includes(`(${e.public_filename})`));
  }
});
test('Gemini index retains four distinct shared references and separates earlier conversation shares', () => {
  for (const id of ['0BDNv2yzrcPUD2Ir3','0RAc1RAjwHD1Fs4s6','FJErmTcTq4QsQV38N','XuQYP7dJMGH6Ao4uM']) {
    assert.ok(article.includes(`https://share.google/aimode/${id}`));
  }
  assert.ok(article.includes('three earlier URLs refer to one conversation'));
  assert.ok(record.includes(manifest.share_url));
});
test('Gemini index is linked from shared notice, AI research and SEO article', () => {
  for (const path of ['src/components/InvestigationUpdate.astro','src/data/research.ts','src/pages/seraphine-ai-hallucinations.md','src/pages/seraphine-seo.md']) {
    const source = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
    assert.ok(source.includes('seraphine-gemini/'), path);
  }
});
