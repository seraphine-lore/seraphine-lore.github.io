import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { cardSlug, socialCard, standaloneCards, uniqueCards, fitCardTitle, renderCardSvg } from '../src/lib/social-cards.mjs';
const site = 'https://seraphine-lore.github.io';
const read = path => readFileSync(new URL(`../${path}`,import.meta.url),'utf8');

test('homepage and not-found variants reference a generated home card', () => {
  for (const path of ['/', '/404', '/404/', '/404.html']) {
    const card = socialCard({path,site,headline:'Page not found'});
    assert.equal(card.url,`${site}/og/home.png`);
    assert.match(card.alt,/Seraphine Lore Misinformation Investigation/);
    assert.match(card.alt,/^SERAPHINE LORE — /);
    assert.deepEqual([card.width,card.height,card.type],[1200,630,'image/png']);
  }
});
test('every standalone HTML page has a registered card or explicit fallback', () => {
  const slugs = standaloneCards.map(c=>c.slug);
  for (const file of readdirSync(new URL('../src/pages/',import.meta.url))) {
    if (!file.endsWith('.astro') || file === '[slug].astro') continue;
    assert.ok(slugs.includes(cardSlug(file === 'index.astro' ? '/' : `/${file.slice(0,-6)}/`)),file);
  }
});
test('translated articles use original-route images with honest English-card alt text', () => {
  for(const path of ['/seraphine-tbskyen/','/seraphine-lore-changes/']) {
    const card = socialCard({path,site,headline:'Translated title',translated:true});
    assert.equal(card.url,`${site}/og/${cardSlug(path)}.png`);
    assert.match(card.alt,/English-language research title card/);
    assert.ok(!card.alt.includes('Translated title'));
  }
});
test('all 11 document layouts have matching OG and X image metadata', () => {
  const dir = new URL('../src/layouts/',import.meta.url);
  const layouts = readdirSync(dir).filter(n=>n.endsWith('.astro')).map(n=>[n,readFileSync(new URL(n,dir),'utf8')]).filter(([,s])=>s.includes('<html '));
  assert.equal(layouts.length,11);
  for(const [name,s] of layouts) {
    for(const tag of ['property="og:image" content={card.url}','property="og:image:alt" content={card.alt}','property="og:image:type" content={card.type}','property="og:image:width" content={String(card.width)}','property="og:image:height" content={String(card.height)}','name="twitter:image" content={card.url}','name="twitter:image:alt" content={card.alt}','name="twitter:card" content="summary_large_image"']) assert.ok(s.includes(tag),`${name}: ${tag}`);
    assert.equal((s.match(/property="og:image"/g)||[]).length,1,name);
    assert.match(s,/property="og:locale"/,name);
    if(name!=='SiteLayout.astro') assert.match(s,/socialCard\(\{ path: original,.*translated: true/);
  }
});
test('card generator includes standalone, dynamic, and Markdown routes, and refuses collisions', () => {
  const source = read('src/pages/og/[slug].png.ts');
  for(const token of ['...standaloneCards','...pages.map','...Object.entries(reports)','uniqueCards([','renderCardSvg','sharp(Buffer.from(svg)).png()']) assert.ok(source.includes(token),token);
  assert.throws(()=>uniqueCards([standaloneCards[0],standaloneCards[0]]),/Duplicate social card/);
  assert.throws(()=>uniqueCards([{slug:'broken'}]),/Invalid social card/);
});
test('long and unbroken titles fit within the title region and XML escapes are safe', () => {
  for(const title of ['Seraphine — '+ 'LONG TITLE '.repeat(12), 'W'.repeat(80), 'Research & evidence <example>']) {
    const fit=fitCardTitle(title);
    assert.ok(fit.top-fit.size>=185);
    assert.ok(fit.top+(fit.lines.length-1)*fit.leading+fit.size*.25<=505);
    assert.ok(fit.size>=24);
  }
  const svg=renderCardSvg({title:'Research & evidence <example>',category:'RESEARCH & SOURCES'});
  assert.match(svg,/width="1200" height="630"/);
  assert.match(svg,/>SERAPHINE LORE<\/text>/);
  assert.doesNotMatch(svg,/>SERAPHINE-LORE<\/text>/);
  assert.match(svg,/Research &amp; evidence/);
  assert.match(svg,/&lt;example&gt;/);
  assert.match(svg,/RESEARCH &amp; SOURCES/);
});
