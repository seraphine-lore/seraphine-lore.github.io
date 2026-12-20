import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('priority rune guides distinguish complete PC and mobile pages, dated evidence and historical sections',()=>{
  const pc=read('src/pages/seraphine-runes.md');
  const mobile=read('src/pages/seraphine-wild-rift-runes.md');
  for(const marker of ['Summon Aery','Arcane Comet','Dark Harvest','Guardian','60,980','20,235','Legend: Haste','## First three months — 29 October 2020 to 29 January 2021'])assert.ok(pc.includes(marker),marker);
  for(const marker of ['Ice Overlord','Font of Life, Bone Plating, Revitalize','49.1%','7.3h','## First three months — October 2020 to January 2021'])assert.ok(mobile.includes(marker),marker);
  assert.match(mobile,/not Aery-versus-Ice-Overlord win rates/);
  assert.match(pc,/not a controlled comparison/);
});
test('skins retain catalogue tiers, accurate RP total, official asset references and distinct K/DA forms',()=>{
  const skin=read('src/pages/seraphine-skins.md');
  for(const marker of ['14','11 distinct non-default skin products','7 × 1,350 + 2 × 1,820 + 3,250','16,340 RP','Heartsong','Prestige Ocean Song','T1','seraphine-wallpaper/'])assert.ok(skin.includes(marker),marker);
  assert.equal((skin.match(/<img src="https:\/\/ddragon\.leagueoflegends\.com\/cdn\/img\/champion\/splash\/Seraphine_\d+\.jpg"/g)??[]).length,4);
});
test('K/DA expands the existing research route without losing historical findings',()=>{
  const source=read('src/data/research.ts');
  const start=source.indexOf('"slug": "seraphine-kda"');
  const end=source.indexOf('\n  {',start+1);
  const body=source.slice(start,end);
  for(const marker of ['3,250 RP','Write Your Lyrics','Record Your Song','Excite Your Fans','Perform Live','World Tour','Lexie Liu','SONG, childhood and safeguarding','K/DA Seraphine versus Runeterra Seraphine','Mobile Legends and the Asian mobile MOBA market','The marketing controversy and historical lore'])assert.ok(body.includes(marker),marker);
  const meta=searchMetadata('/seraphine-kda/','K/DA Seraphine','description');
  assert.equal(meta.title,'K/DA Seraphine — ALL OUT Skin, Forms, Songs & Lore');
});
