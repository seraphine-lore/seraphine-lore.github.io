import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const routes=new Set(readdirSync(new URL('../src/pages/',import.meta.url)).map(x=>x.replace(/\.(md|astro)$/,'')));
for(const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g))routes.add(m[1]);
test('three discovery articles use topic-first metadata and valid internal destinations',()=>{
 const entries=researchGroups.flatMap(g=>g.entries.map(e=>e[0]));
 for(const slug of ['seraphine-arcane','seraphine-legends-of-runeterra','seraphine-voice-actor']){
  const s=read('src/pages/'+slug+'.md');
  const title=JSON.parse(s.match(/^title: (.+)$/m)[1]),description=JSON.parse(s.match(/^description: (.+)$/m)[1]);
  const meta=searchMetadata('/'+slug+'/',title,description);
  assert.equal(meta.title,title,slug);
  assert.ok(meta.description.trim().length>0&&meta.description.length<=160,slug);
  assert.ok(title.length<=60&&description.length<=160,slug);
  assert.equal(entries.filter(x=>x===slug).length,1);
  assert.ok(read('src/pages/seraphine.md').includes('](/'+slug+'/)'),slug);
  for(const l of s.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g))assert.ok(routes.has(l[1]),slug+': '+l[1]);
 }
});
test('Arcane, LoR and voice actor articles preserve factual distinctions',()=>{
 const arcane=read('src/pages/seraphine-arcane.md');
 for(const x of ['No confirmed Seraphine appearance','12 October 2023','shared canon','Season 2 concluded'])assert.ok(arcane.includes(x),x);
 const lor=read('src/pages/seraphine-legends-of-runeterra.md');
 for(const x of ['06PZ021','Nine or more New spells','six New spells','50% increase','54%','2,000 games','not current ranked performance'])assert.ok(lor.includes(x),x);
 const voice=read('src/pages/seraphine-voice-actor.md');
 for(const x of ['Michele Panu','Jasmine Clarke','Lexie Liu','Jayvon Rymer','Luiza Caspary','weheartyourlife.com/michele'])assert.ok(voice.includes(x),x);
});
