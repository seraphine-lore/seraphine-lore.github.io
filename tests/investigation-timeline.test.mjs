import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const article = read('src/pages/seraphine-investigation-timeline.md');
const archive = JSON.parse(read('src/data/archives/primary-sources-v1.json'));

test('Timeline links historical primary-source archive records and separates original dates from evidence captures', () => {
  const anchors = new Set([...archive.sources.map(s => 'archive-' + s.id), 'archive-revisions']);
  const links = [...article.matchAll(/\/primary-source-archive\/#([\w-]+)/g)];
  assert.ok(links.length >= 9);
  for (const [, anchor] of links) assert.ok(anchors.has(anchor), anchor);
  assert.ok(article.includes(archive.biographyComparison.originalDate.replace(' 2020', '')));
  assert.ok(article.includes('publication order within that day is not established'));
  assert.ok(article.includes('notification is not the edit timestamp'));
});

test('Timeline is cross-linked from the evidence hubs and retains correction provenance', () => {
  for (const page of ['seraphine-fact-check', 'seraphine-corrections', 'seraphine-faq', 'seraphine-hate-train']) {
    assert.ok(read('src/pages/' + page + '.md').includes('/seraphine-investigation-timeline/'));
  }
  for (const marker of ['+3,831 bytes', 'community misogyny', 'feedback receipt', '/OSINT/gemini/seraphine-lore-2026-12-25/record.md']) {
    assert.ok(article.includes(marker), marker);
  }
});
