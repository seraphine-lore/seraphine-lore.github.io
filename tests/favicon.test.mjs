import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
const layouts = new URL('../src/layouts/', import.meta.url);
const portrait = 'https://ddragon.leagueoflegends.com/cdn/15.13.1/img/champion/Seraphine.png';
test('all 11 document layouts declare the same original Seraphine champion portrait favicon', () => {
  const documents = readdirSync(layouts).filter(name => name.endsWith('.astro')).map(name => [name,readFileSync(new URL(name,layouts),'utf8')]).filter(([,source]) => source.includes('<title>'));
  assert.equal(documents.length,11);
  for (const [name,source] of documents) {
    assert.equal((source.match(/<link rel="icon" /g)||[]).length,1,name);
    assert.ok(source.includes(`<link rel="icon" type="image/png" href="${portrait}" />`),name);
  }
  assert.ok(existsSync(new URL('../public/favicon.svg', import.meta.url)), 'Original gold favicon retained for rollback');
});
