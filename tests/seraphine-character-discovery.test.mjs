import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const routes = new Set(readdirSync(new URL('../src/pages/', import.meta.url)).map(x => x.replace(/\.(md|astro)$/, '')));
for (const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)) routes.add(m[1]);

test('age and cosplay have dedicated, topic-first titles and accessible research navigation', () => {
  const entries = researchGroups.flatMap(group => group.entries.map(x => x[0]));
  for (const slug of ['seraphine-age', 'seraphine-cosplay']) {
    const source = read('src/pages/' + slug + '.md');
    const title = JSON.parse(source.match(/^title: (.+)$/m)[1]);
    const description = JSON.parse(source.match(/^description: (.+)$/m)[1]);
    assert.deepEqual(searchMetadata('/' + slug + '/', title, description), {title, description});
    assert.ok(title.length <= 60 && description.length <= 160, slug);
    assert.match(source, /^layout: \.\.\/layouts\/CharacterLayout\.astro$/m);
    assert.equal(entries.filter(x => x === slug).length, 1);
    assert.ok(read('src/pages/seraphine.md').includes('](/' + slug + '/)'), slug);
    for (const link of source.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g)) assert.ok(routes.has(link[1]), slug + ': ' + link[1]);
  }
  for (const slug of ['seraphine-fanbase','seraphine-skins']) assert.ok(read('src/pages/' + slug + '.md').includes('](/seraphine-cosplay/)'));
});

test('age chronology separates historical age, current Wiki listing, release and K/DA', () => {
  const source = read('src/pages/seraphine-age.md');
  for (const fact of ['17 in 996 AN','979 AN','Riot Reav3','infobox lists her as 18','29 October 2020','K/DA','does not give her a birthday or age']) assert.ok(source.includes(fact), fact);
  assert.ok(source.includes('https://wiki.leagueoflegends.com/en-us/Universe:Seraphine#Trivia'));
});

test('cosplay provides credited official references and practical construction guidance', () => {
  const source = read('src/pages/seraphine-cosplay.md');
  for (const marker of ['17 July 2022','star-guardian-cosplay-guide-part-1','seraphine-details.png','Treble and Bass','K/DA ALL OUT Indie','patch 13.13','SeeU','Fabric and colour matching']) assert.ok(source.includes(marker), marker);
  for (const img of source.matchAll(/<img\b[^>]*>/g)) {
    assert.match(img[0], /alt="[^"]+"/);
    assert.match(img[0], /width="\d+"/);
    assert.match(img[0], /height="\d+"/);
  }
});
