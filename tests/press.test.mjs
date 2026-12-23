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
  for (const text of ['18 Reddit discussions', '+3,831 bytes', 'not a representative survey', 'HEAR the SONG. LISTEN to the ELEGY.']) {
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
  for (const fact of ['10:07', '10:47–11:32', 'Champion Insights: Seraphine', '12 October', 'EMPATHY', 'Brackern', 'unable to rescue', 'omitting', 'AUDIENCE MANIPULATION THROUGH CHERRY-PICKING', '6 January 2022']) assert.ok(caption.includes(fact), fact);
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
