import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { buildStructuredData, serializeStructuredData } from '../src/lib/structured-data.mjs';
import { languages } from '../src/lib/locales.mjs';
const homeUrl = 'https://seraphine-lore.github.io/';
const canonical = `${homeUrl}seraphine-facts/`;
const base = { homeUrl, canonical, title: 'Seraphine Facts', description: 'Evidence guide' };
const nodes = (options = {}) => buildStructuredData({ ...base, ...options })['@graph'];
const type = (graph, value) => graph.find(node => node['@type'] === value);

test('article and webpage are separate, linked entities with resolvable stable IDs', () => {
  const graph = nodes();
  const page = type(graph, 'WebPage');
  const article = type(graph, 'Article');
  assert.equal(article.mainEntityOfPage['@id'], page['@id']);
  assert.equal(page.mainEntity['@id'], article['@id']);
  assert.equal(article.headline, base.title);
  const ids = graph.map(node => node['@id']);
  assert.equal(new Set(ids).size, ids.length);
  for (const node of graph) for (const value of Object.values(node)) {
    if (value && typeof value === 'object' && '@id' in value) assert.ok(ids.includes(value['@id']));
  }
});
test('home, collection and ordinary pages do not pretend to be articles', () => {
  for (const pageType of ['home','collection','page']) {
    const graph = nodes({ pageType });
    assert.equal(type(graph, 'Article'), undefined);
    assert.ok(type(graph, pageType === 'collection' ? 'CollectionPage' : 'WebPage'));
  }
  assert.equal(buildStructuredData({ ...base, isNotFound: true }), null);
  assert.equal(serializeStructuredData(null), null);
});
test('breadcrumbs preserve visible labels and canonical URLs', () => {
  const breadcrumbs = [{name:'Home',url:homeUrl},{name:base.title,url:canonical}];
  const graph = nodes({ breadcrumbs });
  const list = type(graph, 'BreadcrumbList');
  assert.deepEqual(list.itemListElement.map(({position,name,item})=>[position,name,item]), [[1,'Home',homeUrl],[2,base.title,canonical]]);
  assert.equal(type(graph,'WebPage').breadcrumb['@id'],list['@id']);
  assert.equal(type(nodes({breadcrumbs:breadcrumbs.slice(0,1)}),'BreadcrumbList'),undefined);
});
test('only supplied real article images and source links are emitted; dates and authors are not invented', () => {
  const image = `${homeUrl}images/cover.jpg`;
  const article = type(nodes({image,citations:['https://example.org/source','https://example.org/source','javascript:alert(1)',null]}),'Article');
  assert.equal(article.image,image);
  assert.deepEqual(article.citation,['https://example.org/source']);
  const defaultArticle = type(nodes(),'Article');
  for(const key of ['image','citation','datePublished','dateModified','author']) assert.ok(!(key in defaultArticle));
});
test('all 11 site languages have correct page language and a common website identity', () => {
  for (const {code, home} of languages) {
    const url = new URL(home,homeUrl).href;
    const graph = nodes({canonical:url,language:code,pageType:'page'});
    assert.equal(type(graph,'WebPage').inLanguage,code);
    assert.equal(type(graph,'WebPage').url,url);
    assert.equal(type(graph,'WebSite')['@id'],`${homeUrl}#website`);
    assert.equal(type(graph,'WebSite').name,'SERAPHINE LORE');
    assert.equal(type(graph,'Organization').name,'SERAPHINE LORE');
    assert.ok(type(graph,'WebSite').inLanguage.includes(code));
  }
});
test('JSON-LD serialisation prevents script termination and preserves content', () => {
  const graph = buildStructuredData({...base,title:'</script><script>unsafe</script>'});
  const json = serializeStructuredData(graph);
  assert.ok(!json.includes('<'));
  assert.deepEqual(JSON.parse(json),graph);
});
test('all 11 document layouts emit the shared JSON-LD and match HTML language', () => {
  const dir = new URL('../src/layouts/',import.meta.url);
  const layouts = readdirSync(dir).filter(name => name.endsWith('.astro')).map(name=>[name,readFileSync(new URL(name,dir),'utf8')]).filter(([,source])=>source.includes('<html '));
  assert.equal(layouts.length,11);
  for (const [name,source] of layouts) {
    assert.match(source,/serializeStructuredData\(buildStructuredData\(/,name);
    assert.match(source,/type="application\/ld\+json" set:html=\{structuredData\}/,name);
    const language = source.match(/<html lang="([^"]+)"/)[1];
    if(language !== 'en-GB') assert.ok(source.includes(`language: '${language}'`),name);
    else assert.match(source,/citations, isNotFound/);
  }
});
test('report labels and page types, dynamic citations and source-backed images are wired into the layouts', () => {
  const source = path => readFileSync(new URL(`../${path}`,import.meta.url),'utf8');
  assert.match(source('src/layouts/ReportLayout.astro'),/breadcrumbLabel=\{Astro\.url\.pathname === '\/seraphine-lore-misinformation-investigation\/'/);
  assert.match(source('src/layouts/ReportLayout.astro'),/featuredImage=\{frontmatter.featuredImage\}/);
  assert.match(source('src/layouts/ReportLayout.astro'),/seraphine-faq\/.*'page'.*press\/.*'collection'/);
  assert.match(source('src/pages/[slug].astro'),/citations=\{page.references.map\(reference => reference.url\)\}/);
  assert.match(source('src/layouts/SiteLayout.astro'),/existsSync\(resolve\(process.cwd\(\), 'public', imagePath\)\)/);
});

test('TBSkyen publication dates refer to the articles and stay separate from dated evidence', () => {
  const article = slug => type(nodes({ canonical: homeUrl + slug + '/' }), 'Article');
  const main = article('seraphine-tbskyen');
  assert.equal(main.datePublished, '2026-11-28');
  assert.equal(main.dateModified, '2026-12-29');
  const videos = JSON.parse(readFileSync(new URL('../src/data/videos.json', import.meta.url), 'utf8'));
  for (const video of videos.filter(v => v.creator === 'TBSkyen')) {
    assert.equal(article(video.slug).datePublished, '2026-11-29', video.slug);
  }
  assert.equal(article('tbskyen').datePublished, '2026-12-18');
  assert.equal(article('tbskyen-controversy').datePublished, '2026-12-20');
  assert.equal(article('tbskyen-tiktok').datePublished, '2026-12-25');
});
