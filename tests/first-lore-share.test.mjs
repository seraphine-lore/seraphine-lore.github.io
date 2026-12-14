import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url));
const slug='seraphine-hate-train-revived';
const article=read('src/pages/'+slug+'.md').toString('utf8');
const manifest=JSON.parse(read('public/OSINT/reddit-first-lore-share/manifest.json'));
test('first lore share preserves source, visible views and overlapping deletion observations',()=>{
  assert.equal(manifest.displayedPostAge,'1mo');
  assert.equal(manifest.followUpCapture.displayedDeviceTime,'19:25');
  assert.equal(manifest.followUpCapture.displayedViews,'25.6k');
  assert.equal(manifest.exactSubmissionDate,null);
  assert.ok(article.includes(manifest.sourceUrl));
  assert.match(article,/original contents, exact deletion times and reasons for deletion are not visible/);
});
test('public exhibits match SHA-256 register',()=>{
  assert.equal(manifest.publicExhibits.length,3);
  for(const e of manifest.publicExhibits){
    assert.equal(createHash('sha256').update(read('public/OSINT/reddit-first-lore-share/'+e.filename)).digest('hex'),e.sha256);
    assert.ok(article.includes('/OSINT/reddit-first-lore-share/'+e.filename));
  }
});
test('first share is discoverable in the directory and related research',()=>{
  assert.equal(researchGroups.flatMap(g=>g.entries).filter(([s])=>s===slug).length,1);
  for(const s of ['seraphine-hate-train','seraphine-reddit-censorship']){
    assert.ok(article.includes('(/'+s+'/)'));
    assert.ok(read('src/pages/'+s+'.md').toString('utf8').includes('(/'+slug+'/)'));
  }
});
