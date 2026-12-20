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
    else assert.ok(source.includes('const siteTitle = `${title} | SERAPHINE LORE`;'), name);
    assert.ok(source.includes('<title>{siteTitle}</title>'), name);
    assert.match(source, /property="og:site_name" content=(?:\{siteName\}|"SERAPHINE LORE")/, name);
    assert.match(source, /class="wordmark"[^>]*>[\s\S]*?SERAPHINE LORE/, name);
    assert.doesNotMatch(source, /SERAPHINE-LORE/, name);
    assert.ok(source.includes('property="og:title" content={siteTitle}'), name);
    assert.ok(source.includes('name="twitter:title" content={siteTitle}'), name);
    assert.ok(source.includes('name="twitter:description" content={description}'), name);
    assert.ok(source.includes('name="description" content={description}'), name);
    assert.ok(source.includes('property="og:description" content={description}'), name);
  }
});

test('homepage search metadata presents the original lore and safeguarding evidence', () => {
  const meta = searchMetadata('/', 'Seraphine Lore Misinformation Investigation | SERAPHINE LORE', 'Old description');
  assert.equal(meta.title, 'Seraphine Lore — Original Story, Misinformation & Player Harassment');
  assert.match(meta.description, /18 video examinations and ~8,526,925 sampled views/);
  assert.doesNotMatch(meta.title + meta.description, /#operation-nightmareELEGY/);
});

test('all 25 English influencer routes use concise findings about audience influence and player harm', () => {
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  assert.equal(videos.length, 18);
  const slugs = [...videos.map(video => video.slug), 'seraphine-necrit', 'seraphine-tbskyen', 'seraphine-skooch', 'seraphine-nickyboi', 'seraphine-proguides', 'seraphine-deicideares', 'seraphine-youtube'];
  assert.equal(new Set(slugs).size, 25);
  for (const slug of slugs) {
    const meta = searchMetadata('/' + slug + '/', 'Old title', 'Old description');
    assert.notEqual(meta.title, 'Old title', slug);
    assert.ok(meta.description.length > 0 && meta.description.length <= 160, slug);
    assert.match(meta.description, /audience|viewers|fans/i, slug);
    assert.match(meta.description, /harass|harm|hostil|risk|abuse/i, slug);
    assert.doesNotMatch(meta.title, /#operation-nightmareELEGY/, slug);
    if (slug === 'tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent') {
      const original = videos.find(video => video.slug === slug).title;
      assert.ok(meta.title.includes('“' + original + '” — '), slug);
      assert.match(meta.title, /^Seraphine Lore FACT CHECK:/);
    } else assert.ok(meta.title.length <= 60, slug);
  }
  const consolidated = searchMetadata('/seraphine-tbskyen/', '', '').description;
  for (const phrase of ['13-year-old', '@seradotwav', 'Patreon', 'young players', 'harassment']) assert.ok(consolidated.includes(phrase), phrase);
  const craisze = searchMetadata('/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/', '', '').description;
  assert.ok(craisze.includes("master's coursework"));
  const generator = readFileSync(new URL('../scripts/generate-influencer-pages.mjs', import.meta.url), 'utf8');
  assert.ok(generator.includes("'| Original video title | '+tableText(video.title)+' |'"));
});

test('ten translated TBSkyen pages retain the 13-year-old safeguarding and Patreon context in concise metadata', () => {
  for (const locale of ["de-de","es","fr-fr","ko-kr","pl-pl","pt-br","tr-tr","vi-vn","zh-cn","zh-tw"]) {
    const source = readFileSync(new URL('../src/pages/' + locale + '/tbskyen.md', import.meta.url), 'utf8');
    const title = JSON.parse(source.match(/^title: (.+)$/m)[1]);
    const desc = JSON.parse(source.match(/^description: (.+)$/m)[1]);
    assert.ok((title + ' | SERAPHINE LORE').length <= 60, locale);
    assert.ok(desc.length <= 160, locale);
    for (const phrase of ['13', '@seradotwav', 'Patreon']) assert.ok(desc.includes(phrase), locale + ': ' + phrase);
    assert.ok(source.includes('original: "/seraphine-tbskyen/"'), locale);
  }
});

test('topic-first pages retain their search intent and unaffected descriptions', () => {
  assert.deepEqual(searchMetadata('/seraphine-build/', 'Seraphine Build | SERAPHINE LORE', 'Build details'),
    { title: 'Seraphine Build', description: 'Build details' });
  assert.deepEqual(searchMetadata('/seraphine-example/', 'Seraphine Example | SERAPHINE LORE', 'Original evidence'),
    { title: 'Seraphine Lore: Example', description: 'Original evidence' });
  assert.match(searchMetadata('/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/', '', '').title, /^Seraphine Lore FACT CHECK:/);
});

test('legacy and current brand suffixes are removed from topic-first search titles', () => {
  for (const brand of ['SERAPHINE LORE', 'SERAPHINE-LORE']) {
    assert.equal(searchMetadata('/seraphine-build/', 'Seraphine Build | ' + brand, 'Build details').title, 'Seraphine Build');
  }
});
