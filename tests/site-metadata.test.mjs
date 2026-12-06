import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const layouts = new URL('../src/layouts/', import.meta.url);
test('all document layouts use the exact operation suffix in browser and social titles', () => {
  const documentLayouts = readdirSync(layouts)
    .filter(name => name.endsWith('.astro'))
    .map(name => [name, readFileSync(new URL(name, layouts), 'utf8')])
    .filter(([, source]) => /<title>/.test(source));
  assert.equal(documentLayouts.length, 11);
  for (const [name, source] of documentLayouts) {
    assert.match(source, /const siteTitle = `[^\n]*SERAPHINE-LORE \| #operation-nightmareELEGY`;/, name);
    assert.ok(source.includes('<title>{siteTitle}</title>'), name);
    assert.match(source, /property="og:site_name" content=(?:\{siteName\}|"SERAPHINE-LORE")/, name);
    assert.match(source, /class="wordmark"[^>]*>[\s\S]*?SERAPHINE-LORE/, name);
    assert.ok(source.includes('property="og:title" content={siteTitle}'), name);
    assert.ok(source.includes('name="twitter:title" content={siteTitle}'), name);
    assert.ok(source.includes('name="twitter:description" content={description}'), name);
  }
});

test('homepage metadata names the investigation and historical evidence', () => {
  const source = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(source, /title="Seraphine Lore Misinformation Investigation/);
  assert.match(source, /description="[^"]*DreamSONG[^"]*#operation-nightmareELEGY"/);
});
