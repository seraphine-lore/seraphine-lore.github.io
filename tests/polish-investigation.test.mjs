import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Polish consolidated investigation retains the translated evidence register',()=>{
 const s=read('src/pages/pl-pl/seraphine-lore-misinformation-investigation.md');
 assert.match(s,/original: "\/seraphine-lore-misinformation-investigation\/"/);
 assert.match(s,/MANIPULOWANIE ODBIORCAMI/);
 assert.match(s,/0 → 10 ŹRÓDEŁ/);
 assert.equal(s.split('\n').filter(l=>/^#{1,6} /.test(l)).length,76);
 assert.equal(s.split('\n').filter(l=>l.startsWith('|')).length,243);
 assert.doesNotMatch(s,/§\d+§/);
});
