import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { searchMetadata } from '../src/lib/search-metadata.mjs';

const layouts = new URL('../src/layouts/', import.meta.url);
test('all document layouts use concise browser and social titles without the operation suffix', () => {
  const documentLayouts = readdirSync(layouts)
    .filter(name => name.endsWith('.astro'))
    .map(name => [name, readFileSync(new URL(name, layouts), 'utf8')])
    .filter(([, source]) => /<title>/.test(source));
  assert.equal(documentLayouts.length, 11);
  for (const [name, source] of documentLayouts) {
    assert.doesNotMatch(source, /const siteTitle = [^\n]*#operation-nightmareELEGY/, name);
    if (name === 'SiteLayout.astro') assert.ok(source.includes('searchMetadata(Astro.url.pathname, title, sourceDescription)'), name);
    else assert.ok(source.includes('const siteTitle = `${title} | SERAPHINE-LORE`;'), name);
    assert.ok(source.includes('<title>{siteTitle}</title>'), name);
    assert.match(source, /property="og:site_name" content=(?:\{siteName\}|"SERAPHINE-LORE")/, name);
    assert.match(source, /class="wordmark"[^>]*>[\s\S]*?SERAPHINE-LORE/, name);
    assert.ok(source.includes('property="og:title" content={siteTitle}'), name);
    assert.ok(source.includes('name="twitter:title" content={siteTitle}'), name);
    assert.ok(source.includes('name="twitter:description" content={description}'), name);
    assert.ok(source.includes('name="description" content={description}'), name);
    assert.ok(source.includes('property="og:description" content={description}'), name);
  }
});

test('homepage search metadata presents the original lore and safeguarding evidence', () => {
  const meta = searchMetadata('/', 'Seraphine Lore Misinformation Investigation | SERAPHINE-LORE', 'Old description');
  assert.equal(meta.title, 'Seraphine Lore — Original Story, Misinformation & Player Harassment');
  assert.match(meta.description, /17 video examinations and 8,211,050 sampled views/);
  assert.doesNotMatch(meta.title + meta.description, /#operation-nightmareELEGY/);
});

test('all 17 registered videos retain their exact titles with an appended evidence judgement', () => {
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  assert.equal(videos.length, 17);
  for (const video of videos) {
    const meta = searchMetadata('/' + video.slug + '/', 'Old title', 'Old description');
    const quote = '“' + video.title + '” — ';
    assert.ok(meta.title.startsWith('Seraphine Lore'), video.slug);
    assert.ok(meta.title.includes(quote), video.slug);
    assert.ok(meta.title.split(quote)[1].length > 0, video.slug);
    assert.notEqual(meta.description, 'Old description', video.slug);
    assert.doesNotMatch(meta.title, /#operation-nightmareELEGY/, video.slug);
  }
});

test('topic-first pages retain their search intent and unaffected descriptions', () => {
  assert.deepEqual(searchMetadata('/seraphine-build/', 'Seraphine Build | SERAPHINE-LORE', 'Build details'),
    { title: 'Seraphine Build', description: 'Build details' });
  assert.deepEqual(searchMetadata('/seraphine-example/', 'Seraphine Example | SERAPHINE-LORE', 'Original evidence'),
    { title: 'Seraphine Lore: Example', description: 'Original evidence' });
  assert.match(searchMetadata('/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/', '', '').title, /^Seraphine Lore FACT CHECK:/);
});
