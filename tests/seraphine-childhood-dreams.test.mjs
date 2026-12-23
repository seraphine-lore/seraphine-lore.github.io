import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const article = read('src/pages/seraphine-childhood-dreams.md');

test('Childhood Dreams distinguishes the original, social-media cover and distributed single', () => {
  for (const phrase of ['17 February 2017', '17 July 2020', '25 September 2020', 'Jasmine Clarke', 'Ariadne Jenssen and Sebastian Teigen', 'Absofacto and Kosuke Kasza', '2 minutes 44 seconds', 'https://open.spotify.com/album/5zjrTAAnB6fe6ngHCbkPQ4', 'https://us.millenium.gg/news/19782.html', '/seraphine-champion-theme-song/']) assert.ok(article.includes(phrase), phrase);
  assert.match(article, /not by a newly retrieved original SoundCloud timestamp/);
  assert.doesNotMatch(article, /No full lyrics are reproduced here|not a recommendation to sacrifice sleep or relationships/);
  assert.doesNotMatch(article, /I dream a hundred dreams a minute/);
});

test('Childhood Dreams has reciprocal music links and preserves the existing original exhibit', () => {
  for (const [path, route] of [['src/pages/seraphine-songs.md','/seraphine-songs/'], ['src/pages/seraphine-more.md','/seraphine-more/'], ['src/data/research.ts','/seraphine-kda/']]) {
    assert.ok(read(path).includes('/seraphine-childhood-dreams/'), path);
    assert.ok(article.includes(route), route);
  }
  const metadata = JSON.parse(read('public/images/seraphine-childhood-dreams.source.json'));
  const img = readFileSync(new URL('../public/images/seraphine-childhood-dreams.jpg', import.meta.url));
  assert.equal(img.length, metadata.output_bytes);
  assert.equal(createHash('sha1').update(`blob ${img.length}\0`).update(img).digest('hex'), metadata.git_blob_sha1);
  assert.ok(article.includes('/images/seraphine-childhood-dreams.source.json'));
});
