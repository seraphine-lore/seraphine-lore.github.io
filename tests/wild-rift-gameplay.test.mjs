import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { wildRiftRoutes, wildRiftVideos, getWildRiftMedia } from '../src/data/wild-rift-media.mjs';
import { buildStructuredData } from '../src/lib/structured-data.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const keys=Object.keys(wildRiftRoutes);
const base='seraphine-wild-rift';
const slugs=keys.map(k=>base+'-'+k);
test('seventeen distinct mobile pages use accurate titles, sources and historical context',()=>{
  assert.equal(keys.length,17);
  const titles=new Set(), descriptions=new Set();
  for(const slug of slugs){
    const page=read(`src/pages/${slug}.md`);
    const title=JSON.parse(page.match(/^title: (.+)$/m)[1]);
    const desc=JSON.parse(page.match(/^description: (.+)$/m)[1]);
    assert.ok(title.includes('Wild Rift')&&desc.length<=160,slug);
    assert.ok(!titles.has(title)&&!descriptions.has(desc),slug);
    titles.add(title);descriptions.add(desc);
    assert.match(page,slug === base+'-runes' ? /20 December 2026/ : /14 December 2026/);
    assert.match(page,/29 October 2020–29 January 2021/);
    assert.match(page,/wild-rift-patch-notes-7-3h/);
    assert.ok(page.includes('](/seraphine-wild-rift/)'));
    assert.doesNotMatch(page,/[?&]utm_/);
  }
});
test('Wild Rift directory includes original pillar exactly once and all new articles',()=>{
  const groups=researchGroups.flatMap(g=>g.entries.map(e=>e[0]));
  const wr=researchGroups.find(g=>g.id==='wild-rift');
  assert.deepEqual(new Set(wr.entries.map(e=>e[0])),new Set([base,...slugs]));
  for(const slug of [base,...slugs]) assert.equal(groups.filter(s=>s===slug).length,1,slug);
  const hub=read('src/pages/seraphine-wild-rift-guide.md');
  for(const slug of slugs.filter(s=>s!==base+'-guide')) assert.ok(hub.includes('](/'+slug+'/)'),slug);
});
test('mobile media never uses a PC video and preserves verified source dates',()=>{
  assert.equal(wildRiftVideos.length,6);
  assert.equal(new Set(wildRiftVideos.map(v=>v.id)).size,6);
  assert.equal(wildRiftVideos.filter(v=>v.uploadDate>='2020-10-29'&&v.uploadDate<='2021-01-29').length,2);
  for(const slug of slugs){const m=getWildRiftMedia('/'+slug+'/');assert.equal(m.platform,'mobile');assert.ok(m.preview.watchUrl.includes(m.preview.id));assert.equal(m.videos.length,slug.endsWith('-videos')?6:0);}
  assert.equal(getWildRiftMedia('/seraphine-kit/'),undefined);
});
test('mobile schema uses separate game and correct VideoObject count; PC is unchanged',()=>{
  const homeUrl='https://seraphine-lore.github.io/';
  const graph=(slug,gameplay)=>buildStructuredData({homeUrl,canonical:homeUrl+slug+'/',title:'Seraphine',description:'Gameplay',gameplay})['@graph'];
  const mobile=graph(base+'-videos',getWildRiftMedia('/'+base+'-videos/'));
  const game=mobile.find(x=>x['@type']==='VideoGame');
  assert.equal(game.name,'League of Legends: Wild Rift');
  assert.deepEqual(game.gamePlatform,['Android','iOS']);
  assert.equal(mobile.filter(x=>x['@type']==='VideoObject').length,6);
  assert.equal(graph(base+'-kit',getWildRiftMedia('/'+base+'-kit/')).filter(x=>x['@type']==='VideoObject').length,0);
  assert.equal(graph('seraphine-kit',{videos:[]}).find(x=>x['@type']==='VideoGame').gamePlatform,'PC');
});
test('historical chronology avoids projecting later items, modes or Rylai interaction into launch',()=>{
  const history=read('src/pages/seraphine-wild-rift-patch-history.md');
  for(const text of ['2.4a','3.4','2.2','1.1','2.0','7.1h']) assert.ok(history.includes(text));
  assert.match(read('src/pages/seraphine-wild-rift-aram.md'),/no original Wild Rift ARAM queue/);
  const csv=read('public/data/seraphine-wild-rift-statistics.csv').trim().split('\n');
  assert.equal(csv.length,7);assert.ok(csv.slice(1).every(row=>row.includes(',CN,')&&row.startsWith('2026-12-')));
});

test('mobile guides document the standalone active-item system and skin-specific media',()=>{
  for(const slug of ['build','items','patch-history','vs-pc']){
    const page=read('src/pages/seraphine-wild-rift-'+slug+'.md');
    assert.match(page,/patch-7-2-enchantment-system-rework/);
    assert.match(page,/7\.2/);
  }
  const skins=getWildRiftMedia('/seraphine-wild-rift-skins/');
  assert.equal(skins.showcases.length,3);
  assert.equal(skins.image,skins.showcases[0].thumbnailUrl);
  assert.ok(skins.showcases.every(s=>s.watchUrl.endsWith(s.id)&&s.thumbnailUrl.includes(s.id)));
  assert.equal(getWildRiftMedia('/seraphine-wild-rift-mid/').showcases.length,0);
});
