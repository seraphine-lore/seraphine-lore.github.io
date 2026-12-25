import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../src/', import.meta.url));
test('article templates and Markdown omit standalone campaign banners', () => {
  for (const name of readdirSync(root, { recursive: true })) {
    if (!/\.(md|astro|ts)$/.test(name)) continue;
    const source = readFileSync(join(root, name), 'utf8');
    assert.doesNotMatch(source, /^\*\*(?:HUNTtheTRUTH|#(?:nightmareELEGY|JusticeForSkarnerPhine|JusticeForSeraphine)\b)/im, name);
    assert.doesNotMatch(source, /^\*\*(?:INTEGRITY ABOVE ALL\.|HEAR the SONG\. LISTEN to the ELEGY\.)\*\*\s*$/im, name);
    assert.doesNotMatch(source, /(?:eyebrow["']?\s*[:=]|class="eyebrow">)[^\n]*HUNTtheTRUTH/i, name);
  }
});

test('Google AI summaries preserve the location disclosure and conversation links', () => {
  const summary = readFileSync(join(root, 'pages/seraphine-ai-hallucinations.md'), 'utf8');
  const research = readFileSync(join(root, 'data/research.ts'), 'utf8');
  const evidence = readFileSync(join(root, '../public/OSINT/seo/2026-12-06-google-ai-shared-conversation.md'), 'utf8');
  for (const text of [summary, research, evidence]) {
    assert.match(text, /displayed the location without permission/i);
    assert.doesNotMatch(text, /location-permission concerns|according to the CTO|the CTO reports/i);
  }
  const links = text => [...new Set(text.match(/https:\/\/share\.google\/aimode\/[\w-]+/g))].sort();
  const originals = links(evidence);
  assert.equal(originals.length, 3);
  for (const link of originals) assert.ok(links(summary).includes(link), link);
});

test('shared introductions and generated video summaries state findings directly', () => {
  for (const name of ['lib/influencer-hero-subtitles.mjs', 'lib/research-hero-subtitles.mjs', 'data/videos.json']) {
    const copy = readFileSync(join(root, name), 'utf8');
    assert.doesNotMatch(copy, /CTO verdict|the CTO['’]s (?:assessment|COMPLICITY argument)/i, name);
  }
});
