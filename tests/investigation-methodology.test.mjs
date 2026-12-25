import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../src/pages/' + name + '.md', import.meta.url), 'utf8');

test('Methodology is cross-linked from the fact check, timeline and corrections registers', () => {
  for (const name of ['seraphine-fact-check', 'seraphine-investigation-timeline', 'seraphine-corrections']) {
    assert.ok(read(name).includes('/investigation-methodology/'), name);
    assert.ok(read('investigation-methodology').includes('/' + name + '/'), name);
  }
});
test('Methodology preserves evidence scope, provenance and safeguarding standards', () => {
  const article = read('investigation-methodology');
  for (const text of ['SHA-256', 'checksum discrepancy', 'not unique viewers', 'not an independent training-data audit', 'Do not contact, threaten, expose private information', 'Primary sources before secondary narratives']) {
    assert.ok(article.includes(text), text);
  }
});
