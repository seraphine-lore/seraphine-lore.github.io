import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { researchGroups } from '../src/lib/research-navigation.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const slugs = ['guide','build','kit','items','runes','tips','combos','skill-order','mid','apc','support','counters','matchups','passive','ultimate','healing','rylais','synergies','early-game','teamfights','aram','beginner-guide','mastery','patch-history','streamers','vs-sona'].map(s=>'seraphine-'+s);
const pages = new Map(slugs.map(slug => [slug,read(`src/pages/${slug}.md`)]));
const expandedHeadings = new Map([
  ['seraphine-mid', '## Current gameplay — patch 26.24'],
  ['seraphine-apc', '## Current gameplay — patch 26.24'],
  ['seraphine-guide', '## Current gameplay — patch 26.24'],
  ['seraphine-runes', '## Current gameplay — patch 26.24'],
  ['seraphine-aram', '## Best Seraphine ARAM build — patch 26.24'],
  ['seraphine-counters', '## Who counters Seraphine? — patch 26.24'],
  ['seraphine-support', '## Best Seraphine support build — patch 26.24']
]);
const allRoutes = new Set(readdirSync(new URL('../src/pages/',import.meta.url)).filter(s=>!s.startsWith('[')).map(s=>s.replace(/\.(md|astro)$/,'')));
for (const m of read('src/data/research.ts').matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)) allRoutes.add(m[1]);
test('unique routes, titles and descriptions; meaningful headings, sources and internal links',()=>{
  const titles=new Set(), descriptions=new Set();
  for(const [slug,body] of pages){
    const title=body.match(/^title: "(.+)"$/m)?.[1];const description=body.match(/^description: "(.+)"$/m)?.[1];
    assert.ok(title && description && description.length<=160,slug);
    assert.ok(!titles.has(title)&&!descriptions.has(description),slug);titles.add(title);descriptions.add(description);
    assert.match(body,/^layout: \.\.\/layouts\/CharacterLayout\.astro$/m);
    assert.ok((body.match(/^## /gm)||[]).length>=4,slug);
    assert.ok(body.split('\n').includes(expandedHeadings.get(slug) ?? '## Current gameplay — patch 26.24'),slug);
    assert.match(body,/^## First three months — 29 October 2020 to 29 January 2021$/m,slug);
    assert.match(body,expandedHeadings.has(slug) ? /reviewed 20 December 2026/ : /14 December 2026/,slug);
    assert.match(body,/league-of-legends-patch-26-24-notes/,slug);
    assert.match(body,/patch-10-22-notes/,slug);
    assert.match(body,/^intro: ".+"$/m,slug);
    assert.match(body,/^eyebrow: "LEAGUE OF LEGENDS · GAMEPLAY & HISTORICAL ARCHIVE"$/m,slug);
    assert.match(body,/https:\/\/www\.leagueoflegends\.com\//);
    assert.doesNotMatch(body,/[?&]utm_/);
    assert.ok(body.includes('](/seraphine/)'),slug);
    for(const link of body.matchAll(/\]\(\/([a-z0-9-]+)\/\)/g)) assert.ok(allRoutes.has(link[1]),`${slug}: ${link[1]}`);
  }
});
test('every route is reachable from gameplay directory and hub',()=>{
  const group=researchGroups.find(g=>g.id==='gameplay');assert.ok(group);
  assert.deepEqual(new Set(group.entries.map(e=>e[0])),new Set([...slugs,'seraphine-gameplay-videos','seraphine-gameplay-statistics']));
  for(const slug of slugs.filter(s=>s!=='seraphine-guide')) assert.ok(pages.get('seraphine-guide').includes(`](/${slug}/)`),slug);
  assert.ok(read('src/pages/seraphine.md').includes('](/seraphine-guide/)'));
  assert.ok(read('src/layouts/SiteLayout.astro').includes("href('seraphine-guide/')"));
  assert.ok(read('src/pages/index.astro').includes("href('seraphine-guide/')"));
});
test('patch-sensitive pages identify the reviewed patch and link to Riot notes',()=>{
  for(const s of ['build','items','runes','skill-order','support','mid','apc','aram','healing','rylais','counters']){
    const body=pages.get('seraphine-'+s);assert.match(body,expandedHeadings.has('seraphine-'+s) ? /reviewed 20 December 2026/ : /14 December 2026/);assert.match(body,/league-of-legends-patch-26-24-notes/);
  }
});
