import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { includeNickyBoiFrame, nickyBoiSection } from '../src/lib/nickyboi-evidence.mjs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const videos = JSON.parse(read('src/data/videos.json'));
const video = videos.find(v => v.creator === 'NickyBoi');
const guest = videos.find(v => v.creatorSlugs.includes('nickyboi') && v.creatorSlugs.includes('skooch'));

test('NickyBoi’s frame retains the original timestamp, artwork and source attribution', () => {
  assert.equal(video.visualEvidence.timestamp, '10:07');
  assert.equal(video.visualEvidence.originalAttachment, '1000293780.png');
  assert.match(video.featuredImage.caption, /^NickyBoi manipulated his audience to farm views\. At 10:07 he showed Riot’s Seraphine designs\./);
  assert.match(video.featuredImage.caption, /12 October 2020/);
  assert.match(video.featuredImage.caption, /10:47–11:32/);
  const component = read('src/components/NickyBoiEvidence.astro');
  assert.ok(component.includes('path !== article'));
  assert.ok(component.includes('frame.caption'));
  assert.ok(component.includes('champion-insights-seraphine/'));
  assert.ok(read('src/components/CreatorNavigation.astro').includes(video.slug));
});

test('article placement excludes menu references and preserves existing frame positions', () => {
  for (const slug of ['nickyboi', guest.slug, 'seraphine-sociopath', 'zh-cn/seraphine-personality', 'pl-pl/seraphine-lore-misinformation-investigation']) {
    assert.ok(includeNickyBoiFrame('/' + slug + '/'), slug);
  }
  for (const slug of [video.slug, 'seraphine-nickyboi', 'seraphine-lore-misinformation-investigation', 'necrit', 'mrtalkingtree']) {
    assert.equal(includeNickyBoiFrame('/' + slug + '/'), false, slug);
  }
  const page = {sections: [{heading:'Background'}, {paragraphs:['NickyBoi at 10:07']}]};
  assert.equal(nickyBoiSection(page, video.featuredImage.src), 1);
  page.sections.push({ image: video.featuredImage });
  assert.equal(nickyBoiSection(page, video.featuredImage.src), -1);
  assert.equal(nickyBoiSection({sections:[{paragraphs:['<a href="/nickyboi/">Profile</a>']}]}, video.featuredImage.src), -1);
});

test('solo and guest titles stay distinct and each description fits the project limit', () => {
  assert.equal(video.slug, 'nickyboi-' + video.title.toLowerCase().replaceAll(' ', '-'));
  assert.equal(guest.creator, 'Skooch (with NickyBoi)');
  const routes = ['nickyboi', 'seraphine-nickyboi', video.slug, guest.slug, 'skooch-my-final-thoughts-on-seraphine'];
  for (const slug of routes) {
    const {title, description} = searchMetadata('/' + slug + '/', '', '');
    assert.ok(title.length > 0 && title.length <= 60, slug);
    assert.ok(description.length <= 160, slug);
    if (slug === guest.slug) assert.match(description, /03:34.*NickyBoi.*Brackern.*born of brackern blood/);
    else if (slug === 'skooch-my-final-thoughts-on-seraphine') assert.match(description, /13:46.*NickyBoi.*ALL SIX.*Seraphine.*SUNG an ELEGY/);
    else if (slug === 'seraphine-nickyboi') {
      assert.match(description, /NickyBoi manipulated his audience.*Champion Insights.*Seraphine.*connect with others and elevate them/);
    } else assert.ok(description.includes('Seraphine lore'), slug);
  }
});

test('the investigation pairs the 10:07 frame with the artwork between Riot’s two narrative explanations', () => {
  const report = read('src/pages/seraphine-lore-misinformation-investigation.md');
  const section = report.split('#### NickyBoi — 24 October')[1].split('##### 15:09')[0];
  const original = read('public/OSINT/leagueoflegends.com/2020-10-12-seraphine-champion-insights.txt');
  const art = original.match(/\[04_Seraphine_3\.jpg\]\((https:[^)]+)\)/)[1];
  assert.ok(section.includes('href="' + art + '"'));
  assert.ok(section.includes('src="' + video.featuredImage.src + '"'));
  const empathy = 'I really wanted Seraphine to be deeply empathetic';
  const care = 'She may not be able to save them, but that doesn’t mean she doesn’t care for them';
  for (const quote of [empathy, care]) {
    assert.ok(original.includes(quote));
    assert.ok(section.includes(quote));
  }
  assert.ok(original.indexOf(empathy) < original.indexOf(art) && original.indexOf(art) < original.indexOf(care));
  assert.match(section, /10:47–11:32[\s\S]*data-nosnippet[\s\S]*11:33–12:28/);
  assert.equal(searchMetadata('/' + video.slug + '/', '', '').description, video.summary);
});
