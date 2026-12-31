import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../'+p, import.meta.url), 'utf8');
test('technical context leads the existing toggle without losing MGS2 viewing', () => {
 const active = read('src/components/InvestigationUpdate.astro');
 assert.match(active, /<summary><span>SIX YEARS OF MISINFORMATION — REAL CONSEQUENCES<small class="context-topics">\(SEO, AI, SEXUAL HARASSMENT, MISOGYNY &amp; CHILD SAFETY\)<\/small><\/span>/);
 assert.doesNotMatch(active, /RECOMMENDED BACKGROUND CONTEXT — MGS2/);
 for(const marker of ['1 DECEMBER 2026 — FACTUAL FIXES UNDONE','seraphine-wikipedia-lore-corrections-rollback/','1388979310','15 hours and 56 minutes','1329750868','h-Significant_problems_contaminating_SEO_over_6+_years.-20261120032500','Universe:The_Starry-Eyed_Songstress#Change_log','Seraphine/Audio#Trivia','seraphine-wiki-corrections/','3,831 bytes','seraphine-ai-misinformation/','seraphine-seo/','Metal Gear Solid 2: Sons of Liberty','seraphine-wikipedia-kung-fu-man/','the manipulation of public perception through AI','youtube-nocookie.com/embed/jIYBod0ge3Y?playsinline=1']) assert.ok(active.includes(marker),marker);
 assert.ok(active.indexOf('1 DECEMBER 2026 — FACTUAL FIXES UNDONE') < active.indexOf('Metal Gear Solid 2: Sons of Liberty'));
});
test('search label remains accessible but does not occupy visual layout', () => {
 const search=read('src/components/SiteSearch.astro');
 assert.match(search, /<label for="research-search" class="search-label">Search research<\/label>/);
 assert.match(search, /<input id="research-search" type="search"/);
 assert.match(search, /\.search-label \{ position:absolute;[^}]*clip-path:inset\(50%\)/);
 assert.doesNotMatch(search, /\.search-label \{[^}]*(?:display:none|visibility:hidden)/);
 assert.match(search, /form.addEventListener\('submit'/);
 assert.match(search, /event.key === 'ArrowDown'/);
});

test('Wikipedia rollback distinguishes factual corrections, dated rollback and separate talk-page action', () => {
 const page=read('src/pages/seraphine-wikipedia-lore-corrections-rollback.md');
 for(const marker of ['34,637 bytes','1 December 2026','15 hours and 56 minutes','1388979310','1386546861','1389420663','Michele Panu','Inven Global','claimant','lost opportunity','META-SATIRE']) assert.ok(page.toLowerCase().includes(marker.toLowerCase()),marker);
 const banner=read('src/components/InvestigationUpdate.astro');
 assert.doesNotMatch(banner,/Correcting a reference does not automatically/);
 assert.match(banner,/WIKIPEDIA ROLLBACK — SIX YEARS OF SEO DAMAGE &amp; AI MISINFORMATION/);
});

test('active notice names the factual errors and missing primary sources without changing the toggle label', () => {
 const active=read('src/components/InvestigationUpdate.astro');
 assert.match(active, /<summary><span>SIX YEARS OF MISINFORMATION — REAL CONSEQUENCES<small class="context-topics">\(SEO, AI, SEXUAL HARASSMENT, MISOGYNY &amp; CHILD SAFETY\)<\/small><\/span>/);
 for(const marker of ['SIX YEARS AFTER RELEASE — BASIC FACTUAL ERRORS STILL PRESENT','12 November 2020','13 November 2020','Michele Panu','Jasmine Clarke','Lexie Liu','REMOVED — OFFICIAL RIOT SOURCES: CHAMPION INSIGHTS (12 OCTOBER 2020) AND DREAMSONG (2016)','18 influencer cross-examinations','Kung Fu Man','Rayla Heide','red-post-collection-taliyah-shurima.html','seraphine-wikipedia-lore-corrections-rollback/']) assert.ok(active.includes(marker),marker);
});

test('source-filter investigation preserves capture provenance and distinguishes a warning from a final rejection', () => {
 const page=read('src/pages/seraphine-wikipedia-source-filtering-and-editorial-bias.md');
 const log=read('public/OSINT/Wikipedia/2026-12-20-source-filter-warning.md');
 for(const marker of ['Error, edit not published','9 October 2020','12 October 2020','15 October 2020','Clan Ferros','did not identify which URL']) assert.ok(page.includes(marker),marker);
 assert.ok(log.includes('original WebP file, which is absent from the public archive'));
 assert.ok(log.includes('a0554097e03dfe1375d6439871d64a5c2f846905d12430f94ca90a20b2f39005'));
 assert.ok(read('src/pages/seraphine-wikipedia-lore-corrections-rollback.md').includes('/seraphine-wikipedia-source-filtering-and-editorial-bias/'));
 const active=read('src/components/InvestigationUpdate.astro');
 assert.ok(active.includes('seraphine-wikipedia-source-filtering-and-editorial-bias/'));
 assert.match(active, /<summary><span>SIX YEARS OF MISINFORMATION — REAL CONSEQUENCES<small class="context-topics">\(SEO, AI, SEXUAL HARASSMENT, MISOGYNY &amp; CHILD SAFETY\)<\/small><\/span>/);
});

test('second rollback leads the existing notice with exact history and positive reception evidence', () => {
 const active=read('src/components/InvestigationUpdate.astro');
 for(const marker of ['20 DECEMBER 2026 — FACTUAL FIXES UNDONE AGAIN','1392502911','3 HOURS AND 11 MINUTES LATER','rv unreliable sources','79.7% POSITIVE','11,000 likes vs 2,800 dislikes','2026-12-20-second-wikipedia-rollback.md']) assert.ok(active.includes(marker),marker);
 assert.ok(active.indexOf('20 DECEMBER 2026 — FACTUAL FIXES UNDONE AGAIN') < active.indexOf('1 DECEMBER 2026 — FACTUAL FIXES UNDONE'));
 const record=read('public/OSINT/Wikipedia/2026-12-20-second-wikipedia-rollback.md');
 assert.ok(record.includes('1d6aad4a31739bccb8e5f9ccabbb4a2b3977d3721a12f733a4d1821ea73be5ed'));
 assert.ok(record.includes('3 hours and 11 minutes'));
});

test('the shared notice opens with dated updates without repeating the investigation summary', () => {
 const active = read('src/components/InvestigationUpdate.astro').split('<style>')[0];
 assert.doesNotMatch(active, /nuclear judgement/i);
 assert.doesNotMatch(active, /INFLUENCER MISINFORMATION AND REAL PLAYER ABUSE|18 VIDEOS\. SIX INFLUENCERS\.|Both omitted revisions #3, #5 and #6|<strong>Real consequences:<\/strong>|>Influencer evidence matrix<\/a>/);
 const notice = active.match(/<section class="technical-context"[^>]*>([\s\S]*?)<\/section>/)[1].trim();
 assert.match(notice, /^<h2>\d{1,2} [A-Z]+ \d{4} — /);
 assert.ok(notice.includes('31 DECEMBER 2026 — GOOGLE PAGE 1, RESULT #1 WITHIN TWO WEEKS'));
 assert.ok(notice.includes('25 DECEMBER 2026 — GOOGLE AI AMPLIFIES SERAPHINE MISINFORMATION'));
 const dates = [...notice.matchAll(/<h2>(\d{1,2} [A-Z]+ \d{4}) — /g)].map(([, date]) => Date.parse(date));
 assert.ok(dates.every(Number.isFinite));
 assert.deepEqual(dates, dates.toSorted((a, b) => b - a));
 assert.ok(active.includes('24 DECEMBER 2026 — WIKIPEDIA CORRECTIONS RESTORED'));
});
