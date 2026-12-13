import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const article = read('src/pages/seraphine-more.md');

test('MORE records official credits and separates narrative settings and personal commentary', () => {
  for (const text of ['28 October 2020', 'Lexie Liu and Yixuan Pang', '6 November 2020', 'guest artist', 'My ENTJ theme song.', 'https://www.youtube.com/watch?v=3VTkBuxU4yk', '/seraphine-champion-theme-song/', '/cto-legal-statement/#more-integrity-heading']) assert.ok(article.includes(text), text);
  assert.match(article, /without assigning an unverified date or reason/);
  assert.match(article, /wording different from the currently retrieved official description/);
  assert.doesNotMatch(article, /感觉犹如海浪|准备好就一起走/);
});

test('MORE is reciprocally linked with the discography, Made Me This Way and K\/DA research', () => {
  for (const [path, route] of [['src/pages/seraphine-songs.md','/seraphine-songs/'], ['src/pages/seraphine-made-me-this-way.md','/seraphine-made-me-this-way/'], ['src/data/research.ts','/seraphine-kda/']]) {
    assert.ok(read(path).includes('/seraphine-more/'), path);
    assert.ok(article.includes(route), route);
  }
});
