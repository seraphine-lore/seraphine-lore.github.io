import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const layouts = new URL('../src/layouts/', import.meta.url);
test('all document layouts place the recommended background context first, before the always-visible header navigation', () => {
  const docs = readdirSync(layouts).filter(name => name.endsWith('.astro')).map(name => [name, readFileSync(new URL(name, layouts), 'utf8')]).filter(([, source]) => source.includes('<title>'));
  assert.ok(docs.length >= 11);
  for (const [name, source] of docs) {
    assert.match(source, /<header class="topbar">\s*<InvestigationUpdate\s*\/>\s*<div class="topbar-inner">[\s\S]*?<ResearchQuickLinks[^>]*placement="header"[^>]*\/>[\s\S]*?<\/header>/, name);
  }
});
test('update links to an existing evidence anchor and uses a timestamp', () => {
  const banner = readFileSync(new URL('../src/components/InvestigationUpdate.astro', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../src/pages/operation-dreamsong.astro', import.meta.url), 'utf8');
  assert.ok(banner.includes('operation-dreamsong/#reddit-moderation-and-engagement-2026-12-03'));
  assert.ok(page.includes('id="reddit-moderation-and-engagement-2026-12-03"'));
  // Internal evidence navigation should remain in the current tab.
  assert.match(banner, /<a href=\{url\}\s+target="_self"\s+rel="noopener noreferrer">/);
  assert.ok(banner.includes('2026-12-03T07:40:00+07:00'));
});

test('archived red notice preserves its original recipient and dated development handover', () => {
  const banner = readFileSync(new URL('../src/components/InvestigationUpdate.astro', import.meta.url), 'utf8');
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  for (const source of [banner, readme]) {
    assert.match(source, /RED NOTICE — FAO: ASHA SHARMA/);
    assert.doesNotMatch(source, /RED NOTICE[^\n]*ELON MUSK/);
    assert.match(source, /CTO — POST-HOSPITALISATION RECOVERY/);
    assert.match(source, /Scentaraphine, his wife/);
  }
  assert.match(banner, /datetime="2026-12-13"/);
  assert.match(banner, /datetime="2026-12-14"/);
});

test('technical SEO context and original MGS2 viewing share a collapsed toggle; legacy notice is build-time gated', () => {
  const banner = readFileSync(new URL('../src/components/InvestigationUpdate.astro', import.meta.url), 'utf8');
  assert.match(banner, /const SHOW_LEGACY_RED_NOTICE = false;/);
  const legacy = banner.indexOf('{SHOW_LEGACY_RED_NOTICE && (');
  const current = banner.indexOf('{!SHOW_LEGACY_RED_NOTICE && (');
  assert.ok(legacy > 0 && current > legacy);
  const archived = banner.slice(legacy, current);
  const visible = banner.slice(current, banner.indexOf('<style>', current));
  assert.match(archived, /PROJECT RED NOTICE/);
  assert.match(archived, /ChildhoodDreams/);
  assert.match(archived, /culture-exhibits/);
  assert.match(visible, /SIX YEARS OF MISINFORMATION — REAL CONSEQUENCES/);
  assert.match(visible, /\(SEO, AI, SEXUAL HARASSMENT, MISOGYNY &amp; CHILD SAFETY\)/);
  assert.match(visible, /1 DECEMBER 2026 — FACTUAL FIXES UNDONE/);
  assert.match(visible, /seraphine-wikipedia-lore-corrections-rollback\//);
  assert.match(visible, /oldid=1388979310/);
  assert.doesNotMatch(visible, /RECOMMENDED BACKGROUND CONTEXT — MGS2/);
  assert.match(visible, /Metal Gear Solid 2: Sons of Liberty/);
  assert.match(visible, /the manipulation of public perception through AI/);
  assert.match(visible, /youtube-nocookie\.com\/embed\/jIYBod0ge3Y/);
  assert.doesNotMatch(visible, /PROJECT RED NOTICE|ChildhoodDreams|culture-exhibits|POST-HOSPITALISATION/);
  assert.doesNotMatch(visible, /<details[^>]*\sopen(?:\s|>)/);
});

test('README establishes background before the problem statement and preserves evidence-led CTO and CPO sections', () => {
  const source = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const visible = source.replace(/<!--[\s\S]*?-->/g, '');
  const headings = [...visible.matchAll(/^## (.+)$/gm)].map(match => match[1]);
  const background = headings.indexOf('Background Context');
  const context = headings.indexOf('UNDERSTANDING THE CONTROVERSY');
  const comparison = headings.indexOf('MISOGYNY — THE DISPROPORTIONATE HOSTILITY');
  assert.ok(context >= 0 && comparison > context && background > comparison, 'Explain the controversy before the comparison and detailed background');
  assert.deepEqual(headings.slice(background, background + 6), ['Background Context', 'Problem Statement', 'NPO Objective', 'Investigation Overview', 'Business Context and Impact', 'Research Scope and Methodology']);
  for (const section of ['CTO Breakthroughs', 'CTO Recommendations', 'CPO Review and Reader Advisory', 'Acceptance Criteria', 'Factually Recorded Search Rankings', 'Financial Transparency']) assert.ok(headings.includes(section), section);
  for (const fact of ['144', '181 JavaScript', '232 canonical', '£362.91', 'CTO BREAKTHROUGH', 'CTO RECOMMENDATION', 'CPO REVIEW', 'COMPLICITY SAFETY ACT']) assert.ok(visible.includes(fact), fact);
  assert.doesNotMatch(visible, /\*\*RED NOTICE — FAO: ASHA SHARMA|CTO STATUS: 1 HP|ENDGAME — X months|TE: 1 HR|!\[INVESTIGATION UPDATE/);
  assert.equal((visible.match(/m\.youtube\.com\/watch\?v=jIYBod0ge3Y/g) || []).length, 1);
  assert.match(visible, /Primary Acceptance Criterion \(UX\)/);
});

test('README establishes the original narrative and evidence before the NightmareELEGY meta-satire', () => {
  const visible = readFileSync(new URL('../README.md', import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const sequence = [
    '## Background Context',
    '### League of Legends',
    '### K/DA — music and alternative universes',
    '### Seraphine and @seradotwav — 2020',
    '### Skarner and the Brackern — DreamSONG (May 2016)',
    '### Clan Ferros — November 2016',
    '### Champion Insights: Seraphine — 12 October 2020',
    'Rayla Heide, the narrative writer behind Skarner',
    'She may not be able to save them, but that doesn’t mean she doesn’t care for them',
    'The brackern fuel our city, our future. All I can do is SING their ELEGY.',
    'Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.',
    '## Problem Statement',
    '### 18 December 2026 — Misinformation amplified, factual corrections ignored',
    '### The hypocrisy, tragic meta-irony and meta-satire of #JusticeForSkarner',
    '**DreamSONG evolves into NightmareELEGY.**',
    'The cancelled lore now continues in the same universe as',
    '## NPO Objective',
  ];
  let previous = -1;
  for (const term of sequence) {
    const position = visible.indexOf(term, previous + 1);
    assert.ok(position > previous, term);
    previous = position;
  }
  assert.doesNotMatch(visible, /NightmareSONG/);
});
