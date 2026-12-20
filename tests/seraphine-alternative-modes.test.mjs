import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const routes=new Set(readdirSync(new URL('../src/pages/',import.meta.url)).map(x=>x.replace(/\.(md|astro)$/,'')));
for(const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g))routes.add(m[1]);
const slugs=['seraphine-aram-mayhem','seraphine-tft','seraphine-arena','seraphine-urf'];
test('alternative mode guides retain separate routes and topic-first metadata',()=>{
 const group=researchGroups.find(g=>g.id==='game-modes');
 assert.deepEqual(group.entries.map(e=>e[0]),slugs);
 for(const slug of slugs){
  const s=read('src/pages/'+slug+'.md');
  const title=JSON.parse(s.match(/^title: (.+)$/m)[1]);
  const description=JSON.parse(s.match(/^description: (.+)$/m)[1]);
  assert.deepEqual(searchMetadata('/'+slug+'/',title,description),{title,description});
  assert.ok(title.length<=60&&description.length<=160,slug);
  assert.ok(read('src/pages/seraphine-guide.md').includes('](/'+slug+'/)'),slug);
  assert.ok(read('src/pages/seraphine.md').includes('](/'+slug+'/)'),slug);
  for(const link of s.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g))assert.ok(routes.has(link[1]),slug+': '+link[1]);
 }
 assert.ok(read('src/pages/seraphine-aram.md').includes('](/seraphine-aram-mayhem/)'));
});
test('Mayhem and Arena distinguish augment and placement samples',()=>{
 const mayhem=read('src/pages/seraphine-aram-mayhem.md');
 for(const fact of ['Infinite Recursion','1,001,572','56.71%','168,378','26.24','Standard ARAM and Mayhem do not use identical champion modifiers'])assert.ok(mayhem.includes(fact),fact);
 const arena=read('src/pages/seraphine-arena.md');
 for(const fact of ['Spellwake','35,313','53.76%','3.36','18.9% first place','26.24'])assert.ok(arena.includes(fact),fact);
});
test('TFT and URF keep independent patch numbers and availability context',()=>{
 const tft=read('src/pages/seraphine-tft.md');
 for(const fact of ['Set 19','four times before the Stage 2 carousel','Three-star four champions','1,150','18 December','190/285/450','4.35','4.97'])assert.ok(tft.includes(fact),fact);
 const urf=read('src/pages/seraphine-urf.md');
 for(const fact of ['Archived ARURF patch 26.4','63,899','52.87%','It has ended','no next run is confirmed','+300','22 January 2026'])assert.ok(urf.includes(fact),fact);
});
