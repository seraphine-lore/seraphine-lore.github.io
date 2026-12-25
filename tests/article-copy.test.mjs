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
