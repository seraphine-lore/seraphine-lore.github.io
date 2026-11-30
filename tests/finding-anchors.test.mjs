import test from 'node:test';
import assert from 'node:assert/strict';
import { findingSlug, resolveFindingAnchors } from '../src/lib/finding-anchors.mjs';

test('normalises punctuation and Unicode', () => {
  assert.equal(findingSlug('Claude — Rayla Heide’s résumé'), 'finding-claude-rayla-heides-resume');
});
test('handles duplicate and colliding headings', () => {
  const result = resolveFindingAnchors([{heading:'A B'},{heading:'A-B'},{heading:'A B'}]);
  assert.deepEqual(result.map(r => r.id), ['finding-a-b','finding-a-b-2','finding-a-b-3']);
});
test('retains registered permalinks and legacy numbers after reordering', () => {
  const original = resolveFindingAnchors([{heading:'One'},{heading:'Two'}]);
  assert.deepEqual(resolveFindingAnchors([{heading:'Two'},{heading:'One'}], original), [...original].reverse());
});
test('new sections cannot reuse a registered anchor or legacy number', () => {
  const original = resolveFindingAnchors([{heading:'A B'}]);
  const [added] = resolveFindingAnchors([{heading:'A-B'}], original);
  assert.equal(added.id, 'finding-a-b-2');
  assert.equal(added.legacy, 2);
});
