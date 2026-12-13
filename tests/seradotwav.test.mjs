import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const article = read('src/pages/seraphine-seradotwav.md');
test('campaign research preserves creative intent, separately attributed metrics and safeguarding evidence', () => {
  for(const s of ['bethanyhiga.com/portfolio/seradotwav','600,000','50 million','winners.webbyawards.com','17 in 996 AN','SEXUAL HARASSMENT','COMMUNITY MISOGYNY','PARASOCIAL HATRED','dismembered','No graphic images are embedded','lack an authenticated original']) assert.ok(article.includes(s),s);
});
test('campaign article is in the directory and cross-linked from existing research', () => {
  assert.ok(read('src/lib/research-navigation.mjs').includes("'seraphine-seradotwav'"));
  for(const slug of ['seraphine-songs','seraphine-lgbt','seraphine-parasocial-hatred','press','seraphine-childhood-dreams']) {
    assert.ok(read('src/pages/'+slug+'.md').includes('/seraphine-seradotwav/'),slug);
    assert.ok(article.includes('/'+slug+'/'),slug);
  }
});
