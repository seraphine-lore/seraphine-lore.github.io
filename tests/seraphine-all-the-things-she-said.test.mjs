import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const route = '/seraphine-all-the-things-she-said/';
const article = read('src/pages/seraphine-all-the-things-she-said.md');
test('All the Things She Said preserves recording credits and distinct representational evidence', () => {
  for (const phrase of ['25 September 2020','Jasmine Clarke','Absofacto and Kosuke Kasza','https://www.youtube.com/watch?v=FRUq854BvKU','https://www.bethanyhiga.com/marketing/seradotwav','https://www.them.us/story/all-the-things-she-said-tatu-history-explained','17 in 996 AN','child with a guitar','dismembered','SEXUAL HARASSMENT OF PLAYERS','COMMUNITY MISOGYNY','PARASOCIAL HATRED','MINORS SAFEGUARDING','/press/']) assert.ok(article.includes(phrase), phrase);
  assert.doesNotMatch(article, /No lyrics are reproduced here|not a claim about the private lives of the performers/);
  assert.match(article, /not evidence that Riot's cover reproduced those practices/);
});
test('All the Things She Said has reciprocal catalogue, LGBT, Childhood Dreams and K/DA links', () => {
  for (const [path, reciprocal] of [['src/pages/seraphine-songs.md','/seraphine-songs/'],['src/pages/seraphine-lgbt.md','/seraphine-lgbt/'],['src/pages/seraphine-childhood-dreams.md','/seraphine-childhood-dreams/'],['src/data/research.ts','/seraphine-kda/']]) {
    assert.ok(read(path).includes(route), path);
    assert.ok(article.includes(reciprocal), reciprocal);
  }
});
