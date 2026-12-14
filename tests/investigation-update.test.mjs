import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const layouts = new URL('../src/layouts/', import.meta.url);
test('all document layouts place the project notice first, before the always-visible header navigation', () => {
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

test('red notice addresses Asha Sharma and records the dated development handover', () => {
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
