import { researchHeroSubtitle, researchHeroSubtitles } from '../src/lib/research-hero-subtitles.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { prioritySlugs, priorityLabels, researchGroups, englishPrimarySlugs, footerGroupOrder, comparisonLabel, influencerEvidenceLabel, creatorNavigation } from '../src/lib/research-navigation.mjs';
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
  assert.match(footer, /18 video examinations · ~8.53M cumulative views/);
  assert.deepEqual(footerGroupOrder.slice(0,3), ['human-impact','misinformation','corrections']);
  assert.match(read('src/components/ResearchQuickLinks.astro'), /englishPrimarySlugs\.includes\(slug\)/);
});
test('all locales retain the comparison statistics and master evidence destination', () => {
  const creators = ['Skooch','Necrit','TBSkyen','NickyBoi','ProGuides','Craisze','Ares (@deicideares)'];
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

test('research buttons share a border and an accessible active state in every locale', () => {
  const quick = read('src/components/ResearchQuickLinks.astro');
  assert.match(quick, /\.research-priority-list a \{[^}]*min-height: 44px;[^}]*border: 1px solid var\(--gold\);/);
  assert.match(quick, /\.research-priority-list a\[aria-current="page"\] \{ background:/);
  assert.match(quick, /\.research-priority-list a\.research-horror-link \{ border-color: var\(--gold\)/);
  assert.match(read('src/styles/global.css'), /\.topnav a,\.topnav a:visited,\.topnav a:hover,\.topnav a:active\{color:var\(--gold-pale\)\}/);
  assert.match(read('src/layouts/SiteLayout.astro'), /Original lore — 12 October 2020/);
  assert.equal(prioritySlugs[prioritySlugs.indexOf('research') + 1], 'clan-ferros-genocide');
  assert.match(priorityLabels['en-GB'][prioritySlugs.indexOf('clan-ferros-genocide')], /CLAN FERROS — THE BRACKERN GENOCIDE/);
});

test('generated YouTube evidence index foregrounds the complete research sample and human impact', () => {
  if (!files.includes('seraphine-youtube.md')) return;
  const index = read('src/pages/seraphine-youtube.md');
  assert.match(index, /Six Years of Misinformation, Influencer Complicity & Attention Farming/);
  assert.match(index, /18 VIDEOS\. SIX CREATORS\. ~8,526,925 CUMULATIVE VIEWS\. EIGHT EVIDENCE PILLARS\. 144 VIDEO–SOURCE CLASSIFICATIONS\./);
  assert.match(index, /18 videos\. ~8,526,925 views\. Six years of Seraphine lore misinformation/);
  for (const slug of ['seraphine-player-abuse', 'seraphine-misogyny', 'seraphine-parasocial-hatred', 'seraphine-child-safeguarding']) assert.ok(index.includes('](/' + slug + '/)'));
});


test('human-impact header labels distinguish real harassment from a fictional character', () => {
  const misogyny = prioritySlugs.indexOf('seraphine-misogyny');
  const parasocial = prioritySlugs.indexOf('seraphine-parasocial-hatred');
  assert.equal(priorityLabels['en-GB'][misogyny], 'Community MISOGYNY\nReal females harassed');
  assert.equal(priorityLabels['en-GB'][parasocial], 'PARASOCIAL HATRED\ntowards Fictional teenage girl');
  for (const labels of Object.values(priorityLabels)) {
    assert.ok(labels[misogyny].includes('\n'));
    assert.ok(labels[parasocial].includes('\n'));
  }
  assert.match(read('src/components/ResearchQuickLinks.astro'), /\.research-priority-label \{ white-space: pre-line; \}/);
  assert.match(read('src/layouts/ReportLayout.astro'), /frontmatter\.heroSubtitle \?\? frontmatter\.description/);
});

test('misogyny and parasocial hatred introductions retain source-linked engagement evidence', () => {
  const research = read('src/data/research.ts');
  const start = research.indexOf('"slug": "seraphine-misogyny"');
  const finish = research.indexOf('"slug": "seraphine-ai-misinformation"', start);
  assert.ok(start >= 0 && finish > start);
  const misogyny = research.slice(start, finish);
  const parasocial = read('src/pages/seraphine-parasocial-hatred.md');
  assert.match(researchHeroSubtitle('/seraphine-parasocial-hatred/'), /SIX YEARS OF PARASOCIAL HATRED TOWARDS A FICTIONAL TEENAGE GIRL/);
  for (const content of [misogyny, parasocial]) {
    for (const value of ['8,526,925','5,739,260','912,333','0.658%','6.29','414,000','263,300','61,000','29.2K','915','115,907','4,710','544 likes']) assert.ok(content.includes(value), value);
    for (const slug of ['seraphine-vs-2xko','october-2026-source-provenance','seraphine-it-that-sings-skarner-custom-skin','firstrespawn-what-if-you-were-born-as-seraphine','clan-ferros-genocide']) assert.ok(content.includes('/' + slug + '/'), slug);
  }
  assert.match(parasocial, /10\.1093\/joc\/jqaa034/);
});


test('every report uses its specific subtitle or description and renders a nonempty article contents panel', () => {
  const layout = read('src/layouts/ReportLayout.astro');
  assert.match(layout, /frontmatter\.heroSubtitle \?\? frontmatter\.description/);
  assert.doesNotMatch(layout, /The Truth Is Never What It Seems/);
  assert.match(layout, /headings\.filter\(\(heading\) => heading\.depth === 2\)/);
  assert.match(layout, /\{sections\.length > 0 && <nav class="report-toc"/);
  for (const slug of ['seraphine-player-abuse','seraphine-lore-misinformation-investigation','seraphine-lore-misinformation-six-years-later','seraphine-child-safeguarding','seraphine-attention-farming','seraphine-fact-check','clan-ferros-genocide','seraphine-parasocial-hatred']) {
    assert.match(read('src/pages/' + slug + '.md'), /^heroSubtitle: ".+"$/m, slug);
  }
});

test('MINORS safeguarding records audience awareness and the creators own statements', () => {
  const article = read('src/pages/seraphine-child-safeguarding.md');
  for (const phrase of ['13-year-old','24:12–24:28','@seradotwav','I leverage a PARASOCIAL RELATIONSHIP','They have been very careful with Seraphine','I know that I have MILKED HER FOR EVERY SINGLE VIEW I can','80 PERCENT CHANCE','CYCLE OF HATE','LEAVE HER PLAYERS ALONE','8,526,925','29.2K','115,907','4,710','544 likes','COMPLICITY & ACCOUNTABILITY']) assert.ok(article.includes(phrase), phrase);
  assert.match(article, /https:\/\/www\.youtube\.com\/watch\?v=RTFrfPpw6mk&t=1452s/);
});


test('every primary and featured research destination has a dedicated evidence-led hero subtitle', () => {
  const header = read('src/layouts/SiteLayout.astro').split('<nav aria-label="Primary navigation"')[1].split('</nav>')[0];
  const primary = [...header.matchAll(/href\('([^']+)\/'\)/g)].map(match => match[1]);
  const expected = [...new Set([...primary, ...prioritySlugs])].sort();
  assert.equal(expected.length, 18);
  assert.deepEqual(Object.keys(researchHeroSubtitles).sort(), expected);
  for (const slug of expected) {
    assert.ok(researchHeroSubtitle('/' + slug + '/').length > 100, slug);
    assert.equal(researchHeroSubtitle('/' + slug), researchHeroSubtitles[slug]);
  }
  assert.equal(researchHeroSubtitle('/'), undefined);
  assert.equal(researchHeroSubtitle('/seraphine-guide/'), undefined);
  for (const path of ['src/layouts/ReportLayout.astro','src/layouts/CharacterLayout.astro','src/layouts/InfluencerLayout.astro','src/pages/[slug].astro','src/pages/research.astro']) {
    assert.ok(read(path).includes('researchHeroSubtitle(Astro.url.pathname)'), path);
  }
  const dynamic = read('src/pages/[slug].astro');
  assert.ok(dynamic.includes('{heroSubtitle && <p set:html={page.lead} />}'), 'Preserve detailed source-linked leads below the new hero');
  for (const [slug, phrases] of Object.entries({
    'seraphine-child-safeguarding': ['13-year-old kid','12 October 2020','@seradotwav','COMPLICITY','PARASOCIAL HATRED'],
    'seraphine-player-abuse': ['CYCLE OF HATE','REAL, SENTIENT PLAYERS'],
    'seraphine-misogyny': ['REAL FEMALES HARASSED','8,526,925'],
    'seraphine-attention-farming': ['MILKED HER FOR EVERY SINGLE VIEW','14 November 2020','6.29×'],
    'seraphine-parasocial-hatred': ['8.53M','544 Instagram likes'],
    'seraphine-vs-2xko': ['0.658%','5,739,260','912,333','6.29×'],
    'seraphine-it-that-sings-skarner-custom-skin': ['29.2K','915','115,907','4,710'],
    'seraphine-youtube': ['18 VIDEOS','SIX CREATORS','8,526,925','144 VIDEO–SOURCE CLASSIFICATIONS','EIGHT EVIDENCE PILLARS'],
  })) for (const phrase of phrases) assert.ok(researchHeroSubtitles[slug].includes(phrase), slug + ': ' + phrase);
});

test('shared creator navigation exposes all seven investigation/profile pairs and all 18 videos', () => {
  assert.equal(creatorNavigation.length, 7);
  assert.equal(new Set(creatorNavigation.map(row => row[2])).size, 7);
  for (const [name, investigation, profile] of creatorNavigation) {
    assert.ok(routes.has(profile), name);
    assert.ok(routes.has(investigation) || generatedEvidenceSlugs.has(investigation), name);
  }
  const component = read('src/components/CreatorNavigation.astro');
  assert.match(component, /creatorNavigation\.map/);
  assert.ok(component.indexOf("root + investigation") < component.indexOf("root + profile"));
  const quick = read('src/components/ResearchQuickLinks.astro');
  assert.ok(quick.includes('<CreatorNavigation placement="header" />'));
  assert.ok(quick.includes('<CreatorNavigation placement="footer" />'));
  const layout = read('src/layouts/SiteLayout.astro');
  assert.ok(layout.includes('<CreatorNavigation placement="footer" />'));
  assert.ok(layout.includes('Individual video examinations ({videos.length})'));
  assert.ok(layout.includes('{videos.map(video => ('));
  assert.doesNotMatch(layout, /videos\.filter\(video => video\.creator !== 'Craisze'\)/);
  assert.equal(videos.length, 18);
});
