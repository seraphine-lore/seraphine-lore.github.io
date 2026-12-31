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
    assert.doesNotMatch(source, /const siteTitle = [^\n]*#operation[-_]\w+/i, name);
    if (name === 'SiteLayout.astro') assert.ok(source.includes('searchMetadata(Astro.url.pathname, title, sourceDescription)'), name);
    else assert.ok(source.includes('searchMetadata(Astro.url.pathname, `${title} | SERAPHINE LORE`, sourceDescription)'), name);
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
  assert.equal(meta.title, 'Seraphine Lore — Original Story, Skarner & Misinformation');
  const lead = 'Seraphine helped the Brackern by singing their elegy to spread awareness.';
  assert.ok(meta.description.startsWith(lead));
  assert.ok(readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8').includes('<p class="hero-deck">' + lead));
  assert.match(meta.description, /real-player harassment/);
  assert.doesNotMatch(meta.title + meta.description, /#operation[-_]\w+/i);
});

test('English influencer routes use distinct source-specific search metadata', () => {
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  assert.equal(videos.length, 18);
  const slugs = [...videos.map(video => video.slug), 'seraphine-necrit', 'seraphine-tbskyen', 'seraphine-skooch', 'seraphine-nickyboi', 'seraphine-proguides', 'seraphine-deicideares', 'seraphine-youtube'];
  assert.equal(new Set(slugs).size, 25);
  const titles = new Set();
  const descriptions = new Set();
  for (const slug of slugs) {
    const meta = searchMetadata('/' + slug + '/', 'Old title', 'Old description');
    assert.notEqual(meta.title, 'Old title', slug);
    assert.ok(meta.description.trim().length > 0 && meta.description.length <= 200, slug);
    assert.notEqual(meta.description, 'Old description', slug);
    assert.doesNotMatch(meta.title, /#operation[-_]\w+/i, slug);
    assert.ok(!titles.has(meta.title), slug);
    assert.ok(!descriptions.has(meta.description), slug);
    titles.add(meta.title);
    descriptions.add(meta.description);
    if (slug === 'tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent') {
      assert.match(meta.title, /Hextech Stage: Omitted Brackern Context/);
      assert.doesNotMatch(meta.title, /souls of the innocent/i);
      assert.match(meta.description, /DreamSONG & Riot’s Champion Insights.*helped Skarner.*ELEGY/);
    }
  }
  const consolidated = searchMetadata('/seraphine-tbskyen/', '', '').description;
  for (const phrase of ['13-year-old', 'Seraphine lore', 'in-game harassment', 'MINORS']) assert.ok(consolidated.includes(phrase), phrase);
  const craisze = searchMetadata('/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/', '', '').description;
  assert.match(craisze, /Craisze is factually wrong to claim Seraphine exploited the Brackern for her own fame & success/);
  assert.match(craisze, /“academic” retrospective cites ZERO canon sources/);
  assert.doesNotMatch(craisze, /\b\d{1,2}:\d{2}\b/);
  assert.ok(craisze.length <= 160);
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
    const meta = searchMetadata('/' + locale + '/tbskyen/', title + ' | SERAPHINE LORE', desc);
    for (const phrase of ['13', 'Patreon', '80']) assert.ok(meta.description.includes(phrase), locale + ': ' + phrase);
  }
});

test('topic-first pages retain their search intent and unaffected descriptions', () => {
  assert.deepEqual(searchMetadata('/seraphine-build/', 'Seraphine Build | SERAPHINE LORE', 'Build details'),
    { title: 'Seraphine Build', description: 'Build details' });
  assert.deepEqual(searchMetadata('/seraphine-example/', 'Seraphine Example | SERAPHINE LORE', 'Original evidence'),
    { title: 'Seraphine Lore: Example', description: 'Original evidence' });
  assert.match(searchMetadata('/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/', '', '').title, /Hextech Stage: Omitted Brackern Context/);
});

test('legacy and current brand suffixes are removed from topic-first search titles', () => {
  for (const brand of ['SERAPHINE LORE', 'SERAPHINE-LORE']) {
    assert.equal(searchMetadata('/seraphine-build/', 'Seraphine Build | ' + brand, 'Build details').title, 'Seraphine Build');
  }
});

test('primary lore descriptions state the original narrative findings', () => {
  for (const slug of ['seraphine-original-lore', 'seraphine-helped-brackern-skarner', 'seraphine-skarner', 'seraphine-dreamsong']) {
    const meta = searchMetadata('/' + slug + '/', '', '');
    assert.match(meta.description, /helped/);
    assert.match(meta.description, /HEARING/);
    assert.match(meta.description, /SINGING their ELEGY/);
  }
});

test('TBSkyen articles have distinct search descriptions of up to 160 characters', () => {
  const read = file => readFileSync(new URL('../src/data/' + file, import.meta.url), 'utf8');
  const videos = JSON.parse(read('videos.json')).filter(v => v.creator === 'TBSkyen');
  const tiktok = JSON.parse(read('tbskyen-tiktok.md').match(/^description: (.+)$/m)[1]);
  const slugs = ['seraphine-tbskyen', 'tbskyen', 'tbskyen-controversy', 'tbskyen-tiktok', ...videos.map(v => v.slug)];
  const descriptions = slugs.map(slug => {
    const { description } = searchMetadata('/' + slug + '/', '', slug === 'tbskyen-tiktok' ? tiktok : '');
    assert.match(description, /TBSkyen/, slug);
    assert.ok([...description].length <= 160, slug);
    return description;
  });
  assert.equal(new Set(descriptions).size, slugs.length);
});
