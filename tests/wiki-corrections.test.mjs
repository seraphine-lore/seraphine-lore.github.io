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

test('official League Wiki historical lore corrections have both permanent diff IDs and separate provenance', () => {
 const paths=['src/pages/seraphine-wiki-corrections.md','src/pages/seraphine-corrections.md','src/pages/seraphine-lore-misinformation-investigation.md','src/pages/seraphine-spideraxe30.md','src/pages/seraphine-investigation-timeline.md','src/data/provenance.ts','src/data/research.ts','src/components/InvestigationUpdate.astro','README.md','public/OSINT/Wikipedia/league-wiki-2026-historical-lore-corrections.md','public/OSINT/Wikipedia/manifest.json','src/pages/seraphine-wikipedia-lore-corrections-rollback.md'];
 for(const path of paths){const s=read(path).toString();for(const id of ['4091925','4098382']) assert.ok(s.includes('oldid='+id),path+' '+id);}
 assert.match(article,/0 supporting sources/);
 assert.match(article,/10 sources/);
 assert.ok(article.includes('3146159'));
 assert.ok(article.includes('exact audio revision IDs'));
 assert.match(read('src/components/InvestigationUpdate.astro').toString(),/<summary><span>SIX YEARS OF MISINFORMATION — REAL CONSEQUENCES<small class="context-topics">\(SEO, AI, SEXUAL HARASSMENT, MISOGYNY &amp; CHILD SAFETY\)<\/small><\/span>/);
});
