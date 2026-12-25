import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const routes=new Set(readdirSync(new URL('../src/pages/',import.meta.url)).map(x=>x.replace(/\.(md|astro)$/,'')));
for(const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g))routes.add(m[1]);
test('priority gameplay and music routes retain distinct concise topic metadata',()=>{
 for(const slug of ['seraphine-mid','seraphine-apc','seraphine-guide','seraphine-abilities','seraphine-songs']){
  const page=read('src/pages/'+slug+'.md');
  const title=JSON.parse(page.match(/^title: (.+)$/m)[1]),description=JSON.parse(page.match(/^description: (.+)$/m)[1]);
  const meta=searchMetadata('/'+slug+'/',title,description);
  assert.equal(meta.title,title,slug);
  assert.ok(meta.description.trim().length>0&&meta.description.length<=160,slug);
  assert.ok(title.length<=60&&description.length<=160,slug);
 }
});
test('Mid, APC and role guide preserve dated comparisons and distinct role advice',()=>{
 const mid=read('src/pages/seraphine-mid.md'),apc=read('src/pages/seraphine-apc.md'),guide=read('src/pages/seraphine-guide.md');
 for(const [p,markers] of [[mid,['931 games','47.3%','Zed','Flash + Teleport','14 October PBE']],[apc,['3,347 games','50.8%','29 January 2021','Zven','Imperial Mandate']],[guide,['33,523','50.2%','47.3%','50.8%','Common mistakes','First three months']]]){
  for(const marker of markers)assert.ok(p.includes(marker),marker);
  assert.match(p,/reviewed 20 December 2026/);
  assert.match(p,/## First three months — 29 October 2020 to 29 January 2021/);
  for(const link of p.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g))assert.ok(routes.has(link[1]),link[1]);
 }
});
test('abilities distinguish possible Brackern healing from documented patch mechanics',()=>{
 const s=read('src/pages/seraphine-abilities.md');
 for(const marker of ['could plausibly provide relief or healing to the Brackern consciousnesses','Garen, petricite','40%','up to 75%','16%','160 health','11 seconds','160 / 140 / 120','25.19','26.14','26.18','missing-health multiplier','does not consume the prepared basic-spell Echo'])assert.ok(s.includes(marker),marker);
});
test('music catalogue retains release chronology, performer credits and original testimony',()=>{
 const s=read('src/pages/seraphine-songs.md');
 for(const marker of ['Jasmine Clarke','Lexie Liu','Cameron Stone','Paul Cartwright','Kole Hicks','25 September 2020','16 October 2020','28 October 2020','29 October 2020','30 October 2020','100% her to me','Childhood musical origins versus horror imagery','COMMUNITY MISOGYNY'])assert.ok(s.includes(marker),marker);
 assert.match(s,/12 and 20 December 2026/);
});
