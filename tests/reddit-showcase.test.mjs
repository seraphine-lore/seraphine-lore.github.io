import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url));
const article = read('src/pages/seraphine-reddit-project-showcase.md').toString('utf8');
const manifest = JSON.parse(read('public/OSINT/reddit-showcase/manifest.json'));

test('showcase case study preserves displayed figures and source date', () => {
  assert.equal(manifest.captureDate, '2026-12-14');
  assert.equal(manifest.deviceTime, '17:59');
  assert.equal(manifest.observations.post.displayedViews, '1.4k');
  assert.equal(manifest.observations.earlierComment.displayedScore, 4);
  assert.equal(manifest.observations.authorDisclosure.displayedScore, 0);
  assert.equal(manifest.observations.authorDisclosure.displayedViews, 2);
  assert.match(article, /sexual harassment in-game simply for playing Seraphine/);
  assert.match(article, /neither the identities nor the reasons of voters are visible/);
});
test('public evidence crops match registered hashes and are linked from the article', () => {
  assert.equal(manifest.publicExhibits.length, 3);
  for (const exhibit of manifest.publicExhibits) {
    const path = 'public/OSINT/reddit-showcase/' + exhibit.filename;
    assert.equal(createHash('sha256').update(read(path)).digest('hex'), exhibit.sha256);
    assert.ok(article.includes('/OSINT/reddit-showcase/' + exhibit.filename));
  }
});
test('case study has directory visibility and reciprocal SEO and player-abuse links', () => {
  const slug='seraphine-reddit-project-showcase';
  assert.equal(researchGroups.flatMap(g=>g.entries).filter(([s])=>s===slug).length,1);
  for (const s of ['seraphine-player-abuse','seraphine-seo']) {
    assert.ok(article.includes('(/'+s+'/)'));
    assert.ok(read('src/pages/'+s+'.md').toString('utf8').includes('(/'+slug+'/)'));
  }
});
