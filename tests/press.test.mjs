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
  for (const text of ['8,526,925 cumulative displayed views', 'Fifteen distinct Reddit discussions', '+3,831 bytes', 'not a representative survey', 'A dedicated media enquiry address is not yet listed.', 'HEAR the SONG. LISTEN to the ELEGY.']) {
    assert.ok(article.includes(text), text);
  }
});
