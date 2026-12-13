import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditInternalLinks } from '../scripts/audit-internal-links.mjs';
const report = auditInternalLinks();
test('all checked internal targets resolve, including generated evidence routes and redirects', () => {
  assert.deepEqual(report.unresolved, []);
  assert.ok(report.literalReferencesChecked > 0);
  assert.ok(report.computedReferencesChecked > 0);
});
test('all content pages are discoverable from the homepage without relying on search', () => {
  assert.deepEqual(report.orphans, []);
  assert.equal(report.reachable, report.contentRoutes);
  assert.ok(report.maxSourceLinkDepth <= 2);
});
test('missing historical image files retain manifest provenance and an accessible fallback', () => {
  const known = new Set(report.unavailableCaptures.map(item => item.path));
  for (const path of report.missingImages) assert.ok(known.has(path), path);
  const component = readFileSync(new URL('../src/components/FeaturedImage.astro', import.meta.url), 'utf8');
  assert.match(component, /image && !available/);
  assert.match(component, /Image not available in the public archive/);
});
