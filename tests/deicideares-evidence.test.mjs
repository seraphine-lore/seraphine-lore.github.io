import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { researchGroups, priorityLabels, prioritySlugs, creatorNavigation } from '../src/lib/research-navigation.mjs';
import { createHash } from 'node:crypto';
import { searchMetadata } from '../src/lib/search-metadata.mjs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const route = '/seraphine-deicideares/';
test('Ares (@deicideares) is a separate social-media examination with dated engagement evidence', () => {
  const page = read('src/pages/seraphine-deicideares.md');
  assert.match(page, /evidenceKind: "social-commentary"/);
  assert.ok(page.includes('Counted separately from the [18 YouTube videos](/seraphine-youtube/)'));
  assert.ok(page.includes('Some people genuinely have no idea how much she clashed with the old lore it’s insane.'));
  assert.ok(page.includes('I do however have the 5 sources of evidence which is still available'));
  assert.match(page, /\| Not displayed \|/);
  assert.ok(page.includes('‘Not displayed’ means no count was visible.'));
  assert.ok(page.includes('/OSINT/seo/2026-12-17-deicideares-public-exchange.md'));
  assert.equal(JSON.parse(read('src/data/videos.json')).length, 18);
});
test('Ares (@deicideares) is linked from homepage and shared influencer navigation', () => {
  assert.ok(read('src/pages/index.astro').includes("href('seraphine-deicideares/')"));
  assert.ok(read('src/layouts/InfluencerLayout.astro').includes(route));
  assert.ok(read('src/pages/[slug].astro').includes("href('seraphine-deicideares/')"));
  assert.ok(read('scripts/generate-influencer-pages.mjs').includes(route));
  assert.ok(researchGroups.flatMap(group => group.entries).some(([slug]) => slug === 'seraphine-deicideares'));
  assert.ok(read('src/pages/october-2026-source-provenance.astro').includes(route));
  assert.ok(read('src/pages/seraphine-lore-misinformation-investigation.md').includes(route));
  assert.match(searchMetadata(route, 'Old title', 'Old description').title, /Seraphine Lore: Ares \(@deicideares\)/);
});

test('Ares (@deicideares) supplements existing creator and chronology links without replacing them', () => {
  const home = read('src/pages/index.astro');
  const cards = home.split('id="influencer-cross-examinations"')[1].split('</section>')[0];
  for (const slug of ['seraphine-necrit','seraphine-tbskyen','seraphine-nickyboi','seraphine-skooch','seraphine-proguides','craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong','seraphine-spideraxe30','october-2026-source-provenance','seraphine-deicideares']) assert.ok(cards.includes("href('" + slug + "/')"), slug);
  const footer = read('src/layouts/SiteLayout.astro').split('id="footer-influencer-evidence"')[1].split('id="footer-misinformation"')[0];
  assert.ok(footer.includes('<CreatorNavigation placement="footer" />'));
  assert.ok(creatorNavigation.some(([, investigation, profile]) => investigation === 'seraphine-deicideares' && profile === 'deicideares'));
  const creatorComponent = read('src/components/CreatorNavigation.astro');
  assert.ok(creatorComponent.includes('creatorNavigation.map'));
  assert.ok(creatorComponent.includes("root + investigation + '/'"));
  assert.ok(creatorComponent.includes("root + profile + '/'"));
  for (const [locale, labels] of Object.entries(priorityLabels)) assert.match(labels[prioritySlugs.indexOf('seraphine-youtube')], /Craisze\) · Ares \(@deicideares\) — /, locale);
  const generator = read('scripts/generate-influencer-pages.mjs');
  assert.ok(generator.split('\n').find(line => line.includes('const related=config.filter')).includes(route));
  assert.ok(read('README.md').includes('https://seraphine-lore.github.io' + route));
});
test('public exhibits preserve verified screenshot bytes and the original claim is excluded from snippets', () => {
  const page = read('src/pages/seraphine-deicideares.md');
  assert.ok(page.includes('<span data-nosnippet="">Some people genuinely have no idea how much she clashed with the old lore it’s insane.</span>'));
  const register = read('public/OSINT/seo/2026-12-17-deicideares-public-exchange.md');
  for (const [name, sha] of [["seraphine-deicideares-2026-10-22-skarner-engagement.webp","8aafea32f72e13e5d34d7fbe72db43e495cb9e4cc0c8627f06385999f73c773c"],["seraphine-deicideares-2026-10-29-source-offer.webp","681c6ce49c3ac7e6208c888b313f6eb5c920ed4f616d37a58d094e84b588c2e6"],["seraphine-deicideares-2026-10-30-repost-response.webp","ce5656513f86a5ce2d885685b116965755ca82c6bc19c83de4433eeb080fc073"],["seraphine-deicideares-2026-10-29-historical-access.webp","c93d05a930e5876f828273985589baa5873c6b21852aa47f747a0d1dff13d76f"]]) {
    const bytes = readFileSync(new URL('../public/OSINT/seo/' + name, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), sha, name);
    assert.ok(page.includes('/OSINT/seo/' + name), name);
    assert.ok(register.includes(sha), name);
  }
});

test('Ares follow-up links the X exchange, TikTok comment and profile to all five archived originals', () => {
  const page = read('src/pages/seraphine-deicideares.md');
  const record = 'OSINT/seo/2026-12-26-deicideares-follow-up.md';
  const register = read('public/' + record);
  const { files } = JSON.parse(read('public/OSINT/image-register.json'));
  for (const file of ['src/pages/deicideares.md', 'src/pages/seraphine-deicideares.md', 'README.md']) {
    assert.ok(read(file).includes(record), file);
  }
  assert.ok(page.includes('## DeicideAres — the hypocrisy of opposing misinformation'));
  assert.ok(page.includes('“Account not found” and “No posts” for @deicideares'));
  assert.ok(register.includes('1000441172.png'));
  for (const label of ['x-reply-and-block', 'x-quote-post', 'tiktok-gameplay', 'tiktok-comment', 'tiktok-account-not-found']) {
    const name = 'seraphine-deicideares-2026-12-26-' + label + '.webp';
    const path = 'public/OSINT/seo/' + name;
    const entries = files.filter(file => file.path === path);
    assert.equal(entries.length, 1, name);
    const bytes = readFileSync(new URL('../' + path, import.meta.url));
    const hash = createHash('sha256').update(bytes).digest('hex');
    assert.equal(hash, entries[0].sha256, name);
    assert.equal(hash, entries[0].sourceSha256, name);
    assert.ok(register.split('\n').some(row => row.includes(name) && row.includes(hash)), name);
    assert.ok(page.includes('src="/OSINT/seo/' + name + '"'), name);
  }
});
