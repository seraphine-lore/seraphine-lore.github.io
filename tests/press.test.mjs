import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../src/pages/' + name + '.md', import.meta.url), 'utf8');

test('Press briefing cross-links the core evidence and methodology', () => {
  for (const name of ['investigation-methodology', 'seraphine-investigation-timeline', 'seraphine-fact-check']) {
    assert.ok(read(name).includes('/press/'), name);
    assert.ok(read('press').includes('/' + name + '/'), name);
  }
});
test('Press briefing retains source scope and editorial convention', () => {
  const article = read('press');
  for (const text of ['18 Reddit discussions', '+3,831 bytes', 'not a representative survey', 'SINGING their ELEGY']) {
    assert.ok(article.includes(text), text);
  }
});

test('press briefing contains the dated findings without administrative placeholders', () => {
  const article = read('press');
  for (const text of ['six influencers', '144 video–source classifications', '13-year-old', '80%', 'milked her for every single view I can', '/OSINT/misogyny-player-abuse/README.md']) assert.ok(article.includes(text), text);
  assert.doesNotMatch(article, /A dedicated media enquiry address|Journalists are encouraged|For publication, consult|This briefing is an independent project summary|^## Editorial angles|^## Media enquiries and editorial accountability/m);
});

test('the NickyBoi caption documents the source omission and audience manipulation finding', () => {
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  const caption = videos.find(video => video.slug === 'nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends').featuredImage.caption;
  for (const fact of ['10:07', '10:47–11:32', 'Champion Insights (12 October 2020)', 'She cared about the trapped souls', 'Brackern', 'couldn’t save them', 'He omitted', 'manipulated his audience to farm views', 'NARCISSISTIC, SELFISH SOCIOPATH', 'HEAR', 'SONG', '6 January 2022']) assert.ok(caption.includes(fact), fact);
});

test('TBSkyen caption identifies the same-day contradiction and selective source presentation', () => {
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  const caption = videos.find(video => video.slug === 'tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3').featuredImage.caption;
  for (const fact of ['00:27 / 00:59', '12 October 2020', '18 June 2021', 'EMPATHY', 'Brackern', 'SAME-DAY', '80%', 'AUDIENCE MANIPULATION']) assert.ok(caption.includes(fact), fact);
});

test('shared captions omit redundant judgement labels', () => {
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  for (const slug of ['nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends', 'tbskyen-seraphine-looks-out-of-place-in-piltover-and-zaun-part-3']) assert.doesNotMatch(videos.find(video => video.slug === slug).featuredImage.caption, /CTO JUDGEMENT|My judgement/i);
});

test('the Seraphine TBSkyen page uses the revised caption and links each video title to its evidence', () => {
  const component = readFileSync(new URL('../src/components/FeaturedImage.astro', import.meta.url), 'utf8');
  const caption = readFileSync(new URL('../src/components/TBSkyenPart3Caption.astro', import.meta.url), 'utf8');
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'))
    .filter(video => video.creatorSlugs.includes('tbskyen'));
  assert.ok(component.includes("=== root + 'seraphine-tbskyen'"));
  assert.ok(component.includes("publicPath === '" + videos.find(video => video.featuredImage).featuredImage.src.slice(1) + "'"));
  assert.match(component, /showPartThreeCaption \? <figcaption><TBSkyenPart3Caption \/><\/figcaption>/);
  assert.equal(videos.length, 7);
  const localTitles = Array.from(caption.matchAll(/<a href="#[^"]+">([^<]+)<\/a>/g), match => match[1]);
  assert.deepEqual(localTitles, videos.map(video => video.title));
  for (const phrase of ['HELPED Skarner’s people by HEARING their suffering and SINGING THEIR ELEGY',
    'The SAME narrative writer', '00:27 / 00:59', '11:45–12:55', '13:03–14:49', '17:57–18:57',
    'EMPATHY for the Brackern', 'All I can do is SING THEIR ELEGY.', 'Seraphine hoped the crystal’s VOICE would be among them.',
    '#3 ·', '#5 ·', '#6 ·', 'To power whose career, exactly?']) assert.ok(caption.includes(phrase), phrase);
  assert.doesNotMatch(caption, /youtu(?:be(?:-nocookie)?\.com|\.be)\//i);
});
