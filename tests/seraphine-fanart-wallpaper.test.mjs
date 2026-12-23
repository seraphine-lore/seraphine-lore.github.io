import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const routes = new Set(readdirSync(new URL('../src/pages/', import.meta.url)).map(x => x.replace(/\.(md|astro)$/, '')));
for (const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)) routes.add(m[1]);

test('fanart and wallpaper have dedicated topic-first metadata and reachable routes', () => {
  const entries = researchGroups.flatMap(group => group.entries.map(x => x[0]));
  for (const slug of ['seraphine-fanart', 'seraphine-wallpaper']) {
    const source = read('src/pages/' + slug + '.md');
    const title = JSON.parse(source.match(/^title: (.+)$/m)[1]);
    const description = JSON.parse(source.match(/^description: (.+)$/m)[1]);
    const meta = searchMetadata('/' + slug + '/', title, description);
    assert.equal(meta.title, title, slug);
    assert.ok(meta.description.trim().length > 0 && meta.description.length <= 160, slug);
    assert.ok(title.length <= 60 && description.length <= 160, slug);
    assert.equal(entries.filter(x => x === slug).length, 1);
    for (const page of ['seraphine','seraphine-fanbase','seraphine-skins','seraphine-cosplay']) assert.ok(read('src/pages/' + page + '.md').includes('](/' + slug + '/)'), page + ': ' + slug);
    for (const link of source.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g)) assert.ok(routes.has(link[1]), slug + ': ' + link[1]);
  }
});

test('wallpaper gallery preserves the 14 official skin numbers, alt text and original artwork links', () => {
  const source = read('src/pages/seraphine-wallpaper.md');
  const imgs = [...source.matchAll(/<img\b[^>]*src="https:\/\/ddragon\.leagueoflegends\.com\/cdn\/img\/champion\/splash\/Seraphine_(\d+)\.jpg"[^>]*>/g)];
  assert.deepEqual(imgs.map(m => Number(m[1])), [0,1,2,3,4,14,15,24,34,43,50,59,68,69]);
  for (const [img, id] of imgs) {
    assert.match(img, /alt="[^"]+"/);
    assert.match(img, /width="1215" height="717"/);
    assert.match(img, /loading="lazy"/);
    assert.ok(source.includes('href="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Seraphine_' + id + '.jpg"'));
  }
  assert.ok(source.includes('does not add original detail'));
  assert.ok(source.includes('kda-official-fan-club'));
});

test('fanart preserves creator credit, original source links and historical chronology', () => {
  const source = read('src/pages/seraphine-fanart.md');
  for (const marker of ['9 October 2020','4 October 2020','23 December 2020','DoMyzu','RIPShinaide','yanfy','Paddy-F','KeydoBurakai','MonoriRogue','MeiSyren','Jason Xiaojie','Chouaib Meraoumia','28 June 2023','deviantart.com/meisyren/art/Seraphine-POPStar-857063732']) assert.ok(source.includes(marker), marker);
  assert.equal((source.match(/<img\b/g) ?? []).length, 1);
  assert.ok(source.includes('distinct from the 2020 fan concept'));
});
