import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { prioritySlugs, priorityLabels, researchGroups, englishPrimarySlugs, footerGroupOrder, comparisonLabel, influencerEvidenceLabel } from '../src/lib/research-navigation.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const files = readdirSync(new URL('../src/pages/', import.meta.url));
const routes = new Set([...files.map(x => x.replace(/\.(md|astro|mdx)$/, '')), ...Array.from(read('src/data/research.ts').matchAll(/(?:"slug"|\bslug)\s*:\s*["']([^"']+)["']/g), x => x[1]), 'seraphine-youtube']);
const entries = researchGroups.flatMap(g => g.entries.map(e => e[0]));
const videos = JSON.parse(read('src/data/videos.json'));
const generatedEvidenceSlugs = new Set([
  ...videos.filter(v => !v.existing).map(v => v.slug),
  ...videos.flatMap(v => v.creatorSlugs.map(slug => 'seraphine-' + slug))
]);
test('priority destinations and all directory entries resolve to declared routes', () => {
  for (const slug of [...prioritySlugs, ...entries]) assert.ok(routes.has(slug), slug);
  assert.equal(new Set(entries).size, entries.length);
  assert.match(read('scripts/generate-influencer-pages.mjs'), /const indexSlug = 'seraphine-youtube'/);
});
test('every authored top-level markdown article is discoverable through the research directory', () => {
  for (const file of files.filter(x => x.endsWith('.md'))) {
    const slug = file.slice(0, -3);
    if (!generatedEvidenceSlugs.has(slug)) assert.ok(entries.includes(slug), file);
  }
  // Generated evidence is intentionally grouped under the YouTube register.
  assert.ok(entries.includes('seraphine-youtube'));
  if (files.includes('seraphine-youtube.md') || [...generatedEvidenceSlugs].some(slug => files.includes(slug + '.md'))) {
    const index = read('src/pages/seraphine-youtube.md');
    for (const slug of generatedEvidenceSlugs) {
      assert.ok(files.includes(slug + '.md'), 'Missing generated page: ' + slug);
      assert.ok(index.includes('](/' + slug + '/)'), 'Missing YouTube register link: ' + slug);
    }
  }
});
test('all eleven locales provide every priority navigation label', () => {
  assert.equal(Object.keys(priorityLabels).length, 11);
  for (const [locale, labels] of Object.entries(priorityLabels)) assert.equal(labels.length, prioritySlugs.length, locale);
});
test('human impact first, without accordions, scripts or new tabs', () => {
  assert.deepEqual(prioritySlugs.slice(0,5), ['seraphine-player-abuse','seraphine-misogyny','seraphine-parasocial-hatred','seraphine-child-safeguarding','seraphine-attention-farming']);
  const header = read('src/components/ResearchQuickLinks.astro').split(') : (')[0];
  assert.doesNotMatch(header, /<details|<button|<script|target="_blank"/);
  assert.match(header, /aria-current=/);
  const directory = read('src/pages/research.astro');
  assert.doesNotMatch(directory, /<details|<button|<script/);
  assert.match(directory, /group\.entries\.map/);
});
test('notice is explicitly project-labelled and avoids the redundant legal footer', () => {
  const notice = read('src/components/InvestigationUpdate.astro');
  assert.match(notice, /PROJECT RED NOTICE/);
  assert.match(notice, /INTELLIGENCE SHARED WITH THE IPI/);
  assert.doesNotMatch(notice, /Project editorial alert|Not an official legal notice/);
});

test('primary navigation foregrounds real player abuse and evidence rather than gameplay', () => {
  const layout = read('src/layouts/SiteLayout.astro');
  const header = layout.split('<nav aria-label="Primary navigation"')[1].split('</nav>')[0];
  for (const slug of englishPrimarySlugs) assert.ok(header.includes("href('" + slug + "/')"), slug);
  assert.doesNotMatch(header, /seraphine-guide\/|seraphine-wild-rift-guide\//);
  assert.ok(header.indexOf("seraphine-player-abuse/") < header.indexOf("seraphine-original-lore/"));
  assert.match(header, /influencerEvidenceLabel/);
  const footer = layout.split('<footer')[1];
  for (const slug of ['seraphine-player-abuse','seraphine-misogyny','seraphine-child-safeguarding','seraphine-parasocial-hatred','seraphine-youtube','seraphine-attention-farming','seraphine-bandwagon-effect','seraphine-lore-misinformation-six-years-later','seraphine-guide','seraphine-wild-rift-guide']) {
    assert.ok(footer.includes("href('" + slug + "/')"), slug);
  }
  assert.ok(footer.indexOf('id="footer-human-impact"') < footer.indexOf('id="footer-influencer-evidence"'));
  assert.ok(footer.indexOf('id="footer-influencer-evidence"') < footer.indexOf('Character reference, SONGS'));
  assert.ok(footer.includes('comparisonLabel'));
  assert.match(footer, /17 video examinations · 8.21M cumulative views/);
  assert.deepEqual(footerGroupOrder.slice(0,3), ['human-impact','misinformation','corrections']);
  assert.match(read('src/components/ResearchQuickLinks.astro'), /englishPrimarySlugs\.includes\(slug\)/);
});
test('all locales retain the comparison statistics and master evidence destination', () => {
  const creators = ['Skooch','Necrit','TBSkyen','NickyBoi','ProGuides','Craisze'];
  for (const [locale, labels] of Object.entries(priorityLabels)) {
    const evidence = labels[prioritySlugs.indexOf('seraphine-youtube')];
    for (const creator of creators) assert.ok(evidence.includes(creator), locale + ': ' + creator);
    const comparison = labels[prioritySlugs.indexOf('seraphine-vs-2xko')];
    assert.match(comparison, /0[.,]658/);
    assert.match(comparison, /6[.,]29/);
    assert.match(labels[prioritySlugs.indexOf('seraphine-lore-misinformation-six-years-later')], /2020–2026/);
  }
  assert.match(comparisonLabel, /girly, feminine champion/);
  assert.match(comparisonLabel, /5\.74M vs 912K views \(6\.29×\)/);
  assert.match(influencerEvidenceLabel, /COMPLICITY — evidence/);
});
