import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import {readFileSync} from 'node:fs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const data=JSON.parse(read('public/OSINT/seo/2026-12-13-search-console-performance.json'));
const article=read('src/pages/search-rankings.md');
test('ranking milestone totals and percent changes match preserved Search Console rows',()=>{
 const total=(start,end)=>data.daily_rows.filter(r=>r.date>=start&&r.date<=end).reduce((a,r)=>[a[0]+r.impressions,a[1]+r.clicks,a[2]+r.generative_ai_impressions],[0,0,0]);
 const before=total('2026-11-26','2026-12-02'),after=total('2026-12-04','2026-12-10');
 assert.deepEqual(before,[190,2,12]); assert.deepEqual(after,[494,4,38]);
 assert.equal(Math.round((after[0]/before[0]-1)*100),160); assert.equal(Math.round((after[2]/before[2]-1)*100),217);
 assert.deepEqual(data.missing_daily_rows,['2026-11-26']);
 for(const row of data.selected_query_rows) assert.ok(article.includes(`| ${row.query} | **${row.position.toFixed(1)}** | ${row.impressions} | ${row.clicks} |`));
 assert.equal(data.inspection_rows.filter(x=>x.coverage==='Submitted and indexed').length,10);
 assert.equal(data.inspection_rows.length,20);
});
test('rankings are discoverable from SEO and the research directory with measurement scope preserved',()=>{
 assert.ok(read('src/pages/seraphine-seo.md').includes('/search-rankings/'));
 assert.ok(read('src/lib/research-navigation.mjs').includes("['search-rankings'"));
 for(const term of ['not a guaranteed','selected subset','predates measurement','23 December 2026']) assert.ok(article.includes(term),term);
});

test('three-day ranking milestone matches first recorded impressions',()=>{
 const first=data.daily_rows.find(r=>r.impressions>0);
 assert.equal(first.date,'2026-11-29');
 assert.equal(first.position,6.5); assert.equal(first.impressions,17); assert.equal(first.clicks,2);
 assert.equal((Date.parse(first.date)-Date.parse('2026-11-26'))/86400000,3);
 assert.ok(article.includes('TOP-TEN GOOGLE VISIBILITY IN THREE DAYS'));
 assert.ok(article.includes('not an exact elapsed-time measurement from public deployment'));
});


test('18 December Google search capture preserves the PNG and links both SEO registers',()=>{
 const path='public/OSINT/seo/2026-12-18-google-seraphine-lore-rankings-4-and-5.png';
 const bytes=readFileSync(new URL('../'+path,import.meta.url));
 assert.equal(bytes.length,530011);
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(bytes.readUInt32BE(16),709);
 assert.equal(bytes.readUInt32BE(20),1536);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'6bd30dd66900d645664c01d4a6d6a79b8385f99270bfaefed255042f98358c54');
 const record=read('public/OSINT/seo/2026-12-18-google-seraphine-lore-rankings-4-and-5.md');
 assert.ok(record.includes('1000393479.png'));
 for(const sha of ['6bd30dd66900d645664c01d4a6d6a79b8385f99270bfaefed255042f98358c54','d94a0f4cca1bba83dabd8ba24af66e723308ecf6047ac731f9b5e8275f731d7c']) assert.ok(record.includes(sha));
 assert.ok(JSON.parse(read('public/OSINT/image-register.json')).files.some(f=>f.path===path && f.originalFilename==='1000393479.png' && f.sha256==='6bd30dd66900d645664c01d4a6d6a79b8385f99270bfaefed255042f98358c54'));
 for (const page of ['src/pages/seraphine-seo.md','src/pages/search-rankings.md']) {
  const source=read(page);
  for(const term of ['/OSINT/seo/2026-12-18-google-seraphine-lore-rankings-4-and-5.png','/OSINT/seo/2026-12-18-google-seraphine-lore-rankings-4-and-5.md','**#4**','**#5**','/seraphine-lore-misinformation-investigation/','/seraphine-league-of-legends/']) assert.ok(source.includes(term),page+': '+term);
 }
});


test('18 December Bing search capture retains the PNG, provenance and milestone links',()=>{
 const path='public/OSINT/seo/2026-12-18-bing-seraphine-lore-ranking-5.png';
 const bytes=readFileSync(new URL('../'+path,import.meta.url));
 assert.equal(bytes.length,585775);
 assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(bytes.readUInt32BE(16),709);
 assert.equal(bytes.readUInt32BE(20),1536);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'9923f13e84bb93a962f9646404fa61428f1f8f5620e5e144c696547c228dfc17');
 const record=read('public/OSINT/seo/2026-12-18-bing-seraphine-lore-ranking-5.md');
 for(const value of ['1000404602.png','9923f13e84bb93a962f9646404fa61428f1f8f5620e5e144c696547c228dfc17','80abbcaaa52e6c78d8e689e5eac47a9758b25bd37583f908ca81e3c59ba72794','02:14','seraphine lore','18 December 2026','Page one, fifth result']) assert.ok(record.includes(value),value);
 assert.ok(JSON.parse(read('public/OSINT/image-register.json')).files.some(f=>f.path===path && f.originalFilename==='1000404602.png' && f.sha256==='9923f13e84bb93a962f9646404fa61428f1f8f5620e5e144c696547c228dfc17' && f.sourceSha256==='80abbcaaa52e6c78d8e689e5eac47a9758b25bd37583f908ca81e3c59ba72794'));
 for(const page of ['src/pages/seraphine-seo.md','src/pages/search-rankings.md','src/pages/achievements.astro']) {
  const source=read(page);
  for(const value of ['Bing','#5','/OSINT/seo/2026-12-18-bing-seraphine-lore-ranking-5.png','/OSINT/seo/2026-12-18-bing-seraphine-lore-ranking-5.md']) assert.ok(source.includes(value),page+': '+value);
 }
 assert.ok(read('README.md').includes('https://seraphine-lore.github.io/OSINT/seo/2026-12-18-bing-seraphine-lore-ranking-5.png'));
});
