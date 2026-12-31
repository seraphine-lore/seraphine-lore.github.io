import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
import { creatorNavigation, researchGroups } from '../src/lib/research-navigation.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const videos = JSON.parse(read('src/data/videos.json'));
const creators = ["necrit","tbskyen","skooch","nickyboi","proguides","craisze","deicideares"];

test('seven influencer profiles retain discoverable evidence links and specific metadata', () => {
  const entries = researchGroups.flatMap(group => group.entries.map(entry => entry[0]));
  for (const slug of creators) {
    const page = read('src/pages/' + slug + '.md');
    assert.ok(entries.includes(slug), slug);
    if (slug === 'nickyboi') assert.match(page, /^## What NickyBoi Got Wrong About Seraphine Lore$/m);
    else assert.match(page, /## Public career and channel background/);
    assert.match(page, /## What the creator said & what the sources show/);
    assert.ok(page.includes('](/seraphine-player-harassment/)'), slug);
    const title = JSON.parse(page.match(/^title: (.+)$/m)[1]);
    const desc = JSON.parse(page.match(/^description: (.+)$/m)[1]);
    const meta = searchMetadata('/' + slug + '/', title, desc);
    assert.ok(meta.title.toLowerCase().includes(slug), slug);
    assert.ok(meta.description.trim().length > 0 && meta.description.length <= 200, slug);
    assert.ok(desc.length <= 160, slug);
    if (slug === 'nickyboi') {
      assert.equal(title, 'NickyBoi — How Reliable Is His League of Legends Commentary?');
      assert.ok(page.includes('h1: "' + title + '"'));
      assert.deepEqual(meta, { title, description: desc });
      assert.match(page, /07:30:33 GMT/);
      assert.match(page, /LEAVE HER PLAYERS ALONE/);
    } else if (slug === 'skooch') {
      assert.equal(title, 'Skooch — Seraphine Lore Misinformation & Attention Farming');
      assert.ok(page.includes('h1: "' + title + '"'));
      assert.equal(meta.title, title);
      assert.match(desc, /14 November 2020.*MILKED HER FOR EVERY SINGLE VIEW/);
      assert.match(meta.description, /DreamSONG.*FOUR YEARS.*Champion Insights/);
    } else if (slug === 'necrit') {
      assert.equal(title, 'Necrit — How Reliable Is the League of Legends Lore Master?');
      assert.match(page, /^h1: "Necrit — How Reliable Is the “Master of Lore”\?"$/m);
      assert.match(desc, /Necrit on League of Legends lore/);
      assert.match(desc, /FOUR of SIX biography revisions/);
      assert.equal(meta.title, title);
      assert.equal(meta.description, desc);
    } else if (slug === 'deicideares') {
      assert.equal(title, 'DeicideAres — Farming Seraphine Hate in Skarner’s Name');
      assert.equal(JSON.parse(page.match(/^h1: (.+)$/m)[1]), title);
      assert.equal(desc, '“I LOVE SKARNER” — DeicideAres didn’t know DreamSONG. He incorrectly claimed Seraphine clashed with the old lore, yet she could HEAR his kin & SANG their ELEGY.');
      assert.deepEqual(searchMetadata('/deicideares/', '', ''), { title, description: desc });
    } else {
      assert.match(title, /\binfluencer\b/i, slug);
      if (slug === 'proguides') assert.match(desc, /Champion Insights.*08:01–08:17.*12:41–13:14/);
      else assert.match(desc, /\binfluencer\b/i, slug);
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

test('DeicideAres profile links use the standalone handle', () => {
  const entry = researchGroups.flatMap(group => group.entries).find(([slug]) => slug === 'deicideares');
  assert.match(entry[1], /^DeicideAres — /);
  assert.ok(creatorNavigation.some(([name, , profile]) => name === 'DeicideAres' && profile === 'deicideares'));
  assert.ok(read('src/pages/seraphine-youtube.md').includes('[DeicideAres](/deicideares/)'));
});

test('creator profiles and evidence pages keep upload IDs without outbound promotion', () => {
  const ids = videos.flatMap(v => [v.youtubeId, v.visualEvidence?.youtubeId]).filter(Boolean);
  const channels = ['TBSkyen', 'TBSkyenShorts', 'Necrit', 'NickyBoi', 'skooch', 'proguidesleague', 'Craisze'];
  const paths = ['README.md', 'scripts/generate-influencer-pages.mjs',
    ...['src', 'public/OSINT/YouTube'].flatMap(dir =>
      readdirSync(new URL('../' + dir + '/', import.meta.url), { recursive: true })
        .filter(path => /\.(?:astro|md|ts|mjs|json)$/.test(path)).map(path => dir + '/' + path))];
  for (const path of paths) {
    const source = read(path);
    for (const [url] of source.matchAll(/https?:\/\/[^\s"'<>\\)]+/gi)) {
      const link = url.toLowerCase();
      if (/^https?:\/\/(?:[\w-]+\.)?(?:youtube(?:-nocookie)?\.com|youtu\.be)\//.test(link)) {
        assert.ok(!ids.some(id => url.includes(id)), path + ' links to ' + url);
        assert.ok(!channels.some(handle => link.includes('/@' + handle.toLowerCase())), path + ' links to ' + url);
      }
      assert.doesNotMatch(link, /^https?:\/\/(?:www\.)?(?:(?:tbskyen|proguides)\.com\/|patreon\.com\/tbskyen\b)/, path);
    }
  }
});

test('the Twitter controversy posts remain linked with nofollow', () => {
  const article = read('src/pages/seraphine-lore-misinformation-investigation.md');
  for (const handle of ['NickyBoiYT', 'goldendoggyxx', 'deicideares']) {
    assert.ok(article.includes('href="https://x.com/' + handle + '/status/'), handle);
    for (const [tag] of article.matchAll(new RegExp('<a href="https://x.com/' + handle + '/status/[^>]+>', 'g'))) {
      assert.match(tag, /rel="nofollow"/);
    }
  }
});
