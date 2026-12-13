import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { languages, hreflangAlternates } from '../src/lib/locales.mjs';
import { homepageLocales } from '../src/lib/homepage-locales.mjs';
const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8');
test('all ten reading guides expose the same six categories and 27 localised research labels', () => {
 const component = read('src/components/HomepageResearch.astro');
 const ids = [...component.matchAll(/id: '([^']+)',[^\n]+?slugs: \[([^\]]+)\]/g)];
 assert.equal(ids.length,6);
 assert.equal(ids.flatMap(m=>[...m[2].matchAll(/'([^']+)'/g)]).length,27);
 assert.deepEqual(Object.keys(homepageLocales).sort(),languages.slice(1).map(l=>l.code).sort());
 for(const {code,home} of languages.slice(1)) {
  const labels = homepageLocales[code];
  assert.equal(labels.titles.length,6,code);
  assert.equal(labels.labels.length,27,code);
  assert.ok([...labels.titles,...labels.labels,labels.heading,labels.destination,labels.category,labels.directory].every(s=>s.trim().length),code);
  assert.match(read('src/pages'+home+'index.astro'),new RegExp(`<HomepageResearch locale="${code}" />`));
 }
 assert.match(component,/hreflang="en-GB"/);
 assert.match(component,/copy \? " \(EN\)"/);
});
test('each of three mapped alternate clusters has all 11 languages and x-default, with existing translated files',()=>{
 for(const path of ['/','/seraphine-tbskyen/','/seraphine-lore-changes/']){
  const entries=hreflangAlternates(path);
  assert.deepEqual(entries.map(e=>e.code),[...languages.map(l=>l.code),'x-default']);
  assert.equal(entries[0].href,path);
  assert.equal(entries.at(-1).href,path);
  for(const {href} of entries.slice(1,-1)) {
   const route='src/pages'+href.replace(/\/$/,'');
   assert.ok(['.astro','.md','/index.astro'].some(s=>existsSync(new URL('../'+route+s,import.meta.url))),href);
  }
 }
});
test('untranslated research pages do not claim language equivalents',()=>{
 for(const path of ['/research/','/seraphine-player-abuse/','/seraphine-gemini/','/404.html'])assert.deepEqual(hreflangAlternates(path),[]);
});
test('all eleven document layouts use the complete reciprocal hreflang helper and retain notice order',()=>{
 const layouts=readdirSync(new URL('../src/layouts/',import.meta.url)).filter(n=>n.endsWith('.astro')).map(n=>[n,read('src/layouts/'+n)]).filter(([,s])=>s.includes('<title>'));
 assert.equal(layouts.length,11);
 for(const [name,s] of layouts){
  assert.match(s,/hreflangAlternates\((?:original|Astro\.url\.pathname)\)\.map/,name);
  assert.ok(s.indexOf('<InvestigationUpdate />')<s.indexOf('<div class="topbar-inner">'),name);
  assert.match(s,/<link rel="canonical" href=\{canonical\}/,name);
 }
});
