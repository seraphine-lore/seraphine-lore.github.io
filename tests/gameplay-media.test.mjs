import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getGameplayMedia, gameplayRoutes, screenshots, videos } from '../src/data/gameplay-media.mjs';
import { buildStructuredData } from '../src/lib/structured-data.mjs';
const homeUrl='https://seraphine-lore.github.io/';
const graphFor=(slug,gameplay)=>buildStructuredData({homeUrl,canonical:homeUrl+slug+'/',title:'Seraphine',description:'Gameplay',gameplay})['@graph'];
test('26 guides have sourced screenshots and dated modern and historical video links',()=>{
  assert.equal(Object.keys(gameplayRoutes).length,26);
  for(const slug of Object.keys(gameplayRoutes)){
    const media=getGameplayMedia('/seraphine-'+slug+'/');
    assert.equal(media.screenshots.length,1);
    assert.equal(media.links.length,media.replays?.length ? 1 : 2);
    assert.equal(media.videos.length,0);
    assert.ok(media.image.startsWith('https://'));
    assert.equal(media.image,media.screenshots[0].src);
    if (!media.replays?.length) assert.ok(media.links[0].video.uploadDate.startsWith('2026'));
    assert.ok(media.links.at(-1).video.uploadDate<'2021-01-30');
  }
});
test('gallery contains real source-attributed stills and unique dated video embeds',()=>{
  const media=getGameplayMedia('/seraphine-gameplay-videos/');
  assert.equal(media.videos.length,8);
  assert.equal(media.screenshots.length,7);
  assert.equal(new Set(videos.map(v=>v.id)).size,8);
  assert.ok(screenshots.every(s=>s.alt && s.source && s.credit));
  assert.ok(videos.every(v=>v.embedUrl.endsWith(v.id)&&v.thumbnailUrl.includes(v.id)&&/^\d{4}-\d{2}-\d{2}$/.test(v.uploadDate)));
});
test('VideoObject markup only describes videos actually embedded; guides receive game entities and visible images',()=>{
  const gallery=graphFor('seraphine-gameplay-videos',getGameplayMedia('/seraphine-gameplay-videos/'));
  assert.equal(gallery.filter(x=>x['@type']==='VideoObject').length,8);
  assert.equal(gallery.find(x=>x['@type']==='Article').video.length,8);
  const guide=graphFor('seraphine-mid',getGameplayMedia('/seraphine-mid/'));
  assert.ok(!guide.some(x=>x['@type']==='VideoObject'));
  assert.ok(guide.some(x=>x['@type']==='VideoGame'));
  assert.equal(guide.find(x=>x['@type']==='Article').image,getGameplayMedia('/seraphine-mid/').image);
  assert.equal(getGameplayMedia('/seraphine-lore/'),undefined);
  assert.ok(!graphFor('seraphine-lore',undefined).some(x=>x['@type']==='VideoGame'));
});
test('historical match CSV contains four dated source-linked records inside the requested window',()=>{
  const rows=readFileSync(new URL('../public/data/seraphine-launch-pro-matches.csv',import.meta.url),'utf8').trim().split('\n').slice(1);
  assert.equal(rows.length,4);
  assert.ok(rows.every(r=>r.slice(0,10)>='2020-10-29'&&r.slice(0,10)<='2021-01-29'&&r.includes('https://gol.gg/')));
});

test('role-specific replay listings replace generic coaching on lane and matchup guides',()=>{
  for(const [slug,opponent] of [['mid','Orianna'],['apc','Aurora'],['support','Alistar'],['counters','Braum'],['matchups','Rakan']]){
    const m=getGameplayMedia('/seraphine-'+slug+'/');
    assert.ok(m.replays.some(r=>r.title.includes(opponent)&&r.title.includes('26.23')&&r.url.startsWith('https://www.youtube.com/@SeraphineChallengerReplays/search?query=')));
    assert.equal(m.links.length,1);
  }
});
