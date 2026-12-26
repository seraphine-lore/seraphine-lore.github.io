import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
import { researchGroups } from '../src/lib/research-navigation.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const videos = JSON.parse(read('src/data/videos.json'));
const creators = ["necrit","tbskyen","skooch","nickyboi","proguides","craisze","deicideares"];

test('seven influencer profiles retain discoverable evidence links and specific metadata', () => {
  const entries = researchGroups.flatMap(group => group.entries.map(entry => entry[0]));
  for (const slug of creators) {
    const page = read('src/pages/' + slug + '.md');
    assert.ok(entries.includes(slug), slug);
    assert.match(page, /## Public career and channel background/);
    assert.match(page, /## Findings and accountability/);
    assert.ok(page.includes('](/seraphine-player-harassment/)'), slug);
    const title = JSON.parse(page.match(/^title: (.+)$/m)[1]);
    const desc = JSON.parse(page.match(/^description: (.+)$/m)[1]);
    const meta = searchMetadata('/' + slug + '/', title, desc);
    assert.ok(meta.title.toLowerCase().includes(slug), slug);
    assert.ok(meta.description.trim().length > 0 && meta.description.length <= 200, slug);
    assert.ok(desc.length <= 160, slug);
    assert.match(title, /\binfluencer\b/i, slug);
    assert.match(desc, /\binfluencer\b/i, slug);
    if (slug === 'deicideares') {
      assert.match(page, /^h1: "Ares \(@deicideares\) — .+ views for the claim, .+ for the offer of sources"$/m, slug);
    } else {
      assert.match(page, /^h1: .*influencer profile/m, slug);
    }
    const rows = videos.filter(v => v.creatorSlugs.includes(slug) || (slug === 'craisze' && v.creator === 'Craisze'));
    for (const v of rows) {
      assert.ok(page.includes('(/' + v.slug + '/)'), v.slug);
    }
  }
  assert.equal(videos.length, 18);
  const tb = read('src/pages/tbskyen.md');
  for (const phrase of ['13-year-old','Patreon','MINORS','#3, #5 and #6','Champion Insights','80%']) assert.ok(tb.includes(phrase), phrase);
});
