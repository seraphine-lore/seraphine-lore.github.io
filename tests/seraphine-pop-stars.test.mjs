import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const article = read('src/pages/seraphine-pop-stars.md');
test('POP/STARS preserves separate release dates, credits and safeguarding context', () => {
  for (const phrase of ['3 November 2018','22 August 2020','25 September 2020','Jasmine Clarke','Absofacto and Kosuke Kasza','Jessica Karpov','Sebastien Najand','17 in 996 AN','dismembered','SEXUAL HARASSMENT OF PLAYERS','COMMUNITY MISOGYNY','PARASOCIAL HATRED','MINORS SAFEGUARDING','/press/']) assert.ok(article.includes(phrase), phrase);
  assert.doesNotMatch(article, /No lyrics are reproduced here/);
});
test('POP/STARS has reciprocal SONG and K/DA links', () => {
  for (const [path, route] of [['src/pages/seraphine-songs.md','/seraphine-songs/'],['src/pages/seraphine-more.md','/seraphine-more/'],['src/pages/seraphine-childhood-dreams.md','/seraphine-childhood-dreams/'],['src/pages/seraphine-all-the-things-she-said.md','/seraphine-all-the-things-she-said/'],['src/data/research.ts','/seraphine-kda/']]) {
    assert.ok(read(path).includes('/seraphine-pop-stars/'), path);
    assert.ok(article.includes(route), route);
  }
});
