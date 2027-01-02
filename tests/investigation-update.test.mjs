import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const layouts = new URL('../src/layouts/', import.meta.url);
test('all document layouts place the recommended background context first, before the always-visible header navigation', () => {
  const docs = readdirSync(layouts).filter(name => name.endsWith('.astro')).map(name => [name, readFileSync(new URL(name, layouts), 'utf8')]).filter(([, source]) => source.includes('<title>'));
  assert.ok(docs.length >= 11);
  for (const [name, source] of docs) {
    assert.match(source, /<\/div><\/header>\s*<main[^>]*>[\s\S]*?<\/main>\s*<footer class="footer"><div data-nosnippet="">[\s\S]*?<\/div><\/footer>/, name);
    assert.match(source, /<header class="topbar"><div data-nosnippet="">\s*<InvestigationUpdate\s*\/>\s*<div class="topbar-inner">[\s\S]*?<ResearchQuickLinks[^>]*placement="header"[^>]*\/>[\s\S]*?<\/header>/, name);
  }
});
test('Reddit moderation evidence retains its anchor and local capture time', () => {
  const page = readFileSync(new URL('../src/pages/seraphine-reddit-censorship.md', import.meta.url), 'utf8');
  assert.ok(page.includes('id="reddit-moderation-and-engagement-2026-12-03"'));
  assert.ok(page.includes('Capture (3 December, WIB)'));
  assert.ok(page.includes('| r/youtubedrama | 07:40 |'));
});

test('the header and README contain no hidden notice', () => {
  const banner = readFileSync(new URL('../src/components/InvestigationUpdate.astro', import.meta.url), 'utf8');
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  assert.doesNotMatch(banner, /<!--|SHOW_LEGACY_RED_NOTICE|notice-toggle/);
  assert.equal((banner.match(/<details\b/g) ?? []).length, 1);
  assert.doesNotMatch(readme, /<!--|-->|CTO STATUS: 1 HP|ENDGAME — X months/);
});

test('technical SEO context and original MGS2 viewing share a collapsed toggle', () => {
  const visible = readFileSync(new URL('../src/components/InvestigationUpdate.astro', import.meta.url), 'utf8').split('<style>')[0];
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

test('README establishes background before the problem statement and links the NPO under Personal Statement', () => {
  const source = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const visible = source.replace(/<!--[\s\S]*?-->/g, '');
  const technical = readFileSync(new URL('../README-TECHNICAL.md', import.meta.url), 'utf8');
  const headings = [...visible.matchAll(/^## (.+)$/gm)].map(match => match[1]);
  assert.deepEqual(headings.slice(0, 10), [
    'SIX YEARS OF MISINFORMATION — REAL CONSEQUENCES',
    'Key Sections in This README', 'UNDERSTANDING THE CONTROVERSY — Background Context',
    'Problem Statement', 'MISOGYNY — THE DISPROPORTIONATE HOSTILITY',
    'REAL PLAYER ABUSE — FIRST-HAND ACCOUNTS',
    'Investigation Overview', 'Project Breakthroughs',
    'Business Context and Impact', 'Research Scope and Methodology',
  ]);
  const accounts = visible.split('## REAL PLAYER ABUSE — FIRST-HAND ACCOUNTS')[1].split('\n## ')[0];
  assert.equal(accounts.split('https://seraphine-lore.github.io/seraphine-player-abuse/').length - 1, 1);
  assert.equal(accounts.split('comments/1m5ro9v/').length - 1, 1);
  assert.ok(accounts.includes('comments/1pvy3d7/'));
  assert.doesNotMatch(accounts, /^\*\*REAL PLAYER ABUSE:\*\*/m);
  for (const section of ['Google AI citations', 'Search Rankings']) assert.ok(headings.includes(section), section);
  for (const fact of ['144', 'Project Breakthroughs', 'Recommended background context — MGS2']) assert.ok(visible.includes(fact), fact);
  assert.doesNotMatch(source, /^## Financial Transparency$|^\*\*Financial transparency —/im);
  assert.doesNotMatch(visible, /CTO BREAKTHROUGH|## CTO Breakthroughs/);
  assert.doesNotMatch(visible, /NPO Objective|CPO Review|estimated minimum reading and review time|8\+ hours/i);
  const statement = visible.split('## Personal Statement and Acknowledgements')[1].split('\n## ')[0];
  const npoLink = '[Further information about the #WeAreZer0 NPO](docs/we-are-zero/PRINCIPLES.md)';
  assert.equal(visible.split('NPO').length - 1, 1);
  assert.ok(statement.includes(npoLink));
  assert.ok(statement.indexOf(npoLink) > statement.indexOf('cto-legal-statement/'));
  const principles = readFileSync(new URL('../docs/we-are-zero/PRINCIPLES.md', import.meta.url), 'utf8');
  assert.match(principles, /COMPLICITY SAFETY ACT/);
  const integrity = JSON.parse(readFileSync(new URL('../public/OSINT/integrity/manifest.json', import.meta.url), 'utf8'));
  assert.ok(!Object.hasOwn(integrity, 'time_estimate'));
  assert.doesNotMatch(visible, /\*\*RED NOTICE — FAO: ASHA SHARMA|CTO STATUS: 1 HP|ENDGAME — X months|TE: 1 HR|!\[INVESTIGATION UPDATE/);
  assert.equal((visible.match(/m\.youtube\.com\/watch\?v=jIYBod0ge3Y/g) || []).length, 1);
  assert.match(visible, /\[Technical documentation\]\(README-TECHNICAL\.md\)/);
  assert.match(technical, /Primary Acceptance Criterion \(UX\)/);
  for (const section of ['Product Delivery Framework', 'Acceptance Criteria', 'Definition of Done', 'Technical Architecture', 'Release and Engineering Metrics']) {
    assert.ok(!headings.includes(section), section);
    assert.ok(technical.includes('## ' + section), section);
  }
  for (const source of [visible, technical]) assert.doesNotMatch(source, /<!--|-->|^## Delivery Status and Outstanding Work|^### Restore a backup/m);
  assert.match(visible, /Seraphine's song \[\*Made Me This Way\*\]\(https:\/\/www\.youtube\.com\/watch\?v=wkFGt-66oeY\)/);
  assert.doesNotMatch(visible, /^## (?:CTO Recommendations|Public Correspondence|Factually Recorded Search Rankings)$/m);
  assert.ok(visible.indexOf('technology-59809774') > 0 && visible.indexOf('technology-59809774') < visible.indexOf('## UNDERSTANDING THE CONTROVERSY'));
  assert.equal((visible.match(/technology-59809774/g) ?? []).length, 1);
});

test('README establishes the original narrative and evidence before the meta-satire', () => {
  const visible = readFileSync(new URL('../README.md', import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const sequence = [
    '## UNDERSTANDING THE CONTROVERSY — Background Context',
    '## Problem Statement',
    '### COMMUNITY PROPAGANDA AND MISINFORMATION — OCTOBER 2020',
    '### A QUESTION FOR THE READER — INFORMATION INTEGRITY',
    '## MISOGYNY — THE DISPROPORTIONATE HOSTILITY',
    'Seraphine is so pretty, which inspired me to design a new skin.',
    'MrTalkingTree (u/JoJoOfTheStorm)',
    'The brackern fuel our city, our future... All I can do is SING THEIR ELEGY.',
    '### 18 December 2026 — Misinformation amplified, factual corrections ignored',
    'MrTalkingTree failed to answer any questions.',
    '### One optional champion',
    '### The satirical irony of',
    '## REAL PLAYER ABUSE — FIRST-HAND ACCOUNTS',
    '## Investigation Overview',
    '## THE ORIGINAL PRIMARY SOURCES — 2016 AND 2020',
    '### K/DA — music and alternative universes',
    '### Seraphine and @seradotwav — 2020',
    '### Skarner and the Brackern — DreamSONG (May 2016)',
    '### Clan Ferros — November 2016',
    '### Champion Insights: Seraphine — 12 October 2020',
    'Rayla Heide, the narrative writer behind Skarner',
    'She may not be able to save them, but that doesn’t mean she doesn’t care for them',
    'Her hextech crystal had SUNG an ELEGY of what HATRED LEFT UNCHECKED could accomplish.',
    '## Root Cause Analysis',
    '| Technical mechanism | Potential consequence |',
    '## Information Propagation Timeline',
    '### The hypocrisy, tragic meta-irony and meta-satire of #JusticeForSkarner',
    'The ultimate meta-satire:',
    'The cancelled lore now continues in the same universe as',
  ];
  let previous = -1;
  for (const term of sequence) {
    const position = visible.indexOf(term, previous + 1);
    assert.ok(position > previous, term);
    previous = position;
  }
  assert.doesNotMatch(visible, /NightmareSONG/);
});

test('the merged misogyny section compares the two dated body-horror exhibits side by side', () => {
  const source = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const section = source.split('## MISOGYNY —')[1].split('## REAL PLAYER ABUSE —')[0];
  const row = section.split('\n').find(line => line.includes('<img'));
  assert.ok(row?.includes('2026-12-02-reddit-seraphine-is-so-pretty-which-inspired-me-to-design-a-new-skin.png'));
  assert.ok(row.includes('2026-12-02-instagram-it-that-sings-engagement.jpeg'));
  assert.match(section, /content warning: fictional body horror/i);
  for (const [, path] of row.matchAll(/<img src="([^"]+)"/g)) {
    assert.ok(readFileSync(new URL('../' + path, import.meta.url)).length > 0);
  }
});

test('README keeps the October evidence and the reader questions in the Problem Statement', () => {
  const source = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const problem = source.split('\n## Problem Statement\n')[1].split('\n## ')[0];
  assert.deepEqual([...problem.matchAll(/^### (.*)$/gm)].map(match => match[1]), [
    'COMMUNITY PROPAGANDA AND MISINFORMATION — OCTOBER 2020',
    'A QUESTION FOR THE READER — INFORMATION INTEGRITY',
  ]);
  assert.equal((source.match(/^#{2,3} COMMUNITY PROPAGANDA AND MISINFORMATION/gm) ?? []).length, 1);
  assert.equal((source.match(/^#{2,3} A QUESTION FOR THE READER/gm) ?? []).length, 1);
  assert.ok(problem.includes('comments/j9yhuy/') && problem.includes('comments/jdb590/'));
  const analysis = source.split('\n## Root Cause Analysis\n')[1].split('\n## ')[0];
  assert.equal((analysis.match(/^### /gm) ?? []).length, 6);
  const table = '| Technical mechanism | Potential consequence |';
  assert.equal(source.split(table).length, 2);
  assert.ok(analysis.includes(table));
  assert.doesNotMatch(source, /#community-misogyny--documented-evidence/);
});

test('README formats inline quotes and block quotations in bold', () => {
  const source = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  for (const line of source.split('\n')) {
    if (line.startsWith('> ')) assert.match(line, /^> \*\*.+\*\*\s*$/);
    const text = line.replace(/<[^>]*>|`[^`]+`|\]\([^)]+\)/g, '');
    for (const match of text.matchAll(/“[^”]+”|"[^"]+"/g)) {
      const preceding = text.slice(0, match.index);
      assert.equal((preceding.match(/\*\*/g) ?? []).length % 2, 1, match[0]);
      assert.ok(!match[0].includes('**') && text.slice(match.index + match[0].length).includes('**'), match[0]);
    }
  }
});
