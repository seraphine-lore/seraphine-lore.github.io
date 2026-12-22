import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const catalogue=[
  {
    "slug": "seraphine-t1",
    "name": "T1 Seraphine",
    "date": "15 July 2026",
    "id": 68,
    "game": "PC"
  },
  {
    "slug": "seraphine-battle-dove",
    "name": "Battle Dove Seraphine",
    "date": "17 July 2024",
    "id": 43,
    "game": "PC"
  },
  {
    "slug": "seraphine-ocean-song",
    "name": "Ocean Song Seraphine",
    "date": "9 June 2022",
    "id": 14,
    "game": "Both"
  },
  {
    "slug": "seraphine-prestige-ocean-song",
    "name": "Prestige Ocean Song Seraphine",
    "date": "9 June 2022",
    "id": 15,
    "game": "PC"
  },
  {
    "slug": "seraphine-star-guardian",
    "name": "Star Guardian Seraphine",
    "date": "28 June 2023",
    "id": 34,
    "game": "Both"
  },
  {
    "slug": "seraphine-faerie-court",
    "name": "Faerie Court Seraphine",
    "date": "23 March 2023",
    "id": 24,
    "game": "PC"
  },
  {
    "slug": "seraphine-dumpling-darlings",
    "name": "Dumpling Darlings Seraphine",
    "date": "5 March 2025",
    "id": 50,
    "game": "PC"
  },
  {
    "slug": "seraphine-firecracker",
    "name": "Firecracker Seraphine",
    "date": "4 February 2026",
    "id": 59,
    "game": "PC"
  },
  {
    "slug": "seraphine-graceful-phoenix",
    "name": "Graceful Phoenix Seraphine",
    "date": "2 September 2021",
    "id": 4,
    "game": "PC"
  },
  {
    "slug": "seraphine-crystal-rose",
    "name": "Crystal Rose Seraphine",
    "date": "3 December 2023",
    "id": null,
    "game": "Wild Rift"
  },
  {
    "slug": "seraphine-mythmaker",
    "name": "Mythmaker Seraphine",
    "date": "12 January 2023",
    "id": null,
    "game": "Wild Rift"
  },
  {
    "slug": "seraphine-garden-party",
    "name": "Garden Party Seraphine",
    "date": "18 July 2024",
    "id": null,
    "game": "Wild Rift"
  },
  {
    "slug": "seraphine-summer-party",
    "name": "Summer Party Seraphine",
    "date": "12 September 2025",
    "id": null,
    "game": "Wild Rift"
  },
  {
    "slug": "seraphine-petals-of-spring",
    "name": "Petals of Spring Seraphine",
    "date": "4 February 2026",
    "id": null,
    "game": "Wild Rift"
  },
  {
    "slug": "seraphine-prestige-petals-of-spring",
    "name": "Prestige Petals of Spring Seraphine",
    "date": "4 February 2026",
    "id": null,
    "game": "Wild Rift"
  }
];
const routes=new Set(readdirSync(new URL('../src/pages/',import.meta.url)).map(x=>x.replace(/\.(md|astro)$/,'')));
for(const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g))routes.add(m[1]);
test('all fifteen individual skin articles have topic-first metadata, citations and directory links',()=>{
 const entries=researchGroups.flatMap(g=>g.entries.map(e=>e[0]));
 for(const d of catalogue){
  const s=read('src/pages/'+d.slug+'.md');
  const title=JSON.parse(s.match(/^title: (.+)$/m)[1]),description=JSON.parse(s.match(/^description: (.+)$/m)[1]);
  assert.deepEqual(searchMetadata('/'+d.slug+'/',title,description),{title,description});
  assert.ok(title.length<=60&&description.length<=160,d.slug);
  assert.equal(entries.filter(x=>x===d.slug).length,1,d.slug);
  assert.ok(s.includes(d.date),d.slug);
  assert.match(s,/^citations:/m);
  assert.ok(read('src/pages/seraphine-skins.md').includes('](/'+d.slug+'/)'),d.slug);
  if(d.game!=='PC')assert.ok(read('src/pages/seraphine-wild-rift-skins.md').includes('](/'+d.slug+'/)'),d.slug);
  if(d.id!==null){
   assert.ok(s.includes('Seraphine_'+d.id+'.jpg'),d.slug);
   assert.match(s,/width="1215" height="717" alt="[^"]+"/);
   assert.ok(read('src/pages/seraphine-wallpaper.md').includes('](/'+d.slug+'/)'),d.slug);
  }else assert.doesNotMatch(s,/ddragon\.leagueoflegends\.com\/cdn\/img\/champion\/splash/);
  for(const l of s.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g))assert.ok(routes.has(l[1]),d.slug+': '+l[1]);
 }
});
test('limited acquisition and cross-platform pricing remain explicit',()=>{
 const t1=read('src/pages/seraphine-t1.md');
 for(const x of ['26.23','26.16','first patch of 2027','1,350 RP','Elite','Keria'])assert.ok(t1.includes(x),x);
 assert.match(read('src/pages/seraphine-prestige-ocean-song.md'),/125 Mythic Essence/);
 assert.match(read('src/pages/seraphine-prestige-ocean-song.md'),/14 July 2022/);
 assert.match(read('src/pages/seraphine-star-guardian.md'),/15 July 2022 \(Wild Rift\); 28 June 2023 \(PC\)/);
 assert.match(read('src/pages/seraphine-prestige-petals-of-spring.md'),/no fixed current price established/);
});
test('existing K/DA and Heartsong guides and catalogue counts remain intact',()=>{
 const pc=read('src/pages/seraphine-skins.md'),wr=read('src/pages/seraphine-wild-rift-skins.md');
 for(const slug of ['seraphine-kda','seraphine-heartsong'])assert.ok(pc.includes('](/'+slug+'/)'),slug);
 assert.match(pc,/11 distinct non-default skin products/);
 assert.match(pc,/16,340 RP/);
 assert.match(wr,/990 Wild Cores/);
});
test('package and lockfile agree and the v1.9.0 release has dedicated notes',()=>{
 const p=JSON.parse(read('package.json')),l=JSON.parse(read('package-lock.json'));
 assert.equal(p.version,l.version);
 assert.equal(p.version,l.packages[''].version);
 assert.match(read('docs/releases/RELEASE-v1.9.0.md'),/^# SERAPHINE-LORE v1\.9\.0/);
 assert.match(read('CHANGELOG.md'),/^## v1\.9\.0/m);
});
