import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { investigationLinkTarget } from '../src/lib/investigation-link-target.mjs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const layouts = readdirSync(new URL('../src/layouts/', import.meta.url)).filter(n => n.endsWith('.astro')).map(n => [n,read('src/layouts/'+n)]).filter(([,s])=>s.includes('<title>'));
test('all document layouts expose a native same-page skip link before the notice and a focusable main landmark',()=>{
 assert.equal(layouts.length,11);
 for(const [name,s] of layouts){
  assert.match(s, /<a class="skip-link" href="#main">[^<]+<\/a>\s*<header class="topbar">/,name);
  assert.match(s, /<main id="main" tabindex="-1">/,name);
  assert.doesNotMatch(s,/data-skip-to|class="skip-link"[^>]*target=/,name);
 }
});
test('investigation evidence links open separately while normal internal navigation stays in the same tab',()=>{
 const origin='https://seraphine-lore.github.io';
 const source='/seraphine-lore-misinformation-investigation/';
 const target=(href,path=source,inside=true)=>investigationLinkTarget(new URL(href,origin+source),origin,path,inside);
 for(const href of ['/seraphine-necrit/','/seraphine-spideraxe30/','/seraphine-wiki-corrections/','/tbskyen-whats-the-deal-with-seraphine-character-review-league-of-legends/','/craisze-seraphine-six-years-later-an-academic-retrospective-on-how-everything-went-wrong/'])assert.equal(target(href),'_blank',href);
 for(const href of ['#main','#report-contents','/','/seraphine-original-lore/'])assert.equal(target(href),'_self',href);
 assert.equal(target('/seraphine-necrit/','/',true),'_self');
 assert.equal(target('/seraphine-necrit/','/pl-pl/seraphine-lore-misinformation-investigation/',true),'_blank');
 assert.equal(target('#main','/pl-pl/seraphine-lore-misinformation-investigation/',true),'_self');
 assert.equal(target('/seraphine-necrit/',source,false),'_self');
 assert.equal(target('https://www.youtube.com/watch?v=example'),'_blank');
 assert.match(read('src/components/AllLinksNewTab.astro'),/investigationLinkTarget\(destination, window\.location\.origin, window\.location\.pathname/);
});
test('primary navigation, language selector, search and soundtrack controls have 44px targets',()=>{
 assert.match(read('src/styles/global.css'),/\.topnav a \{[^}]*min-height:44px/);
 for(const p of ['LanguageSelector','SiteSearch','HomeSoundtrack'])assert.match(read(`src/components/${p}.astro`),/min-height:44px/);
 assert.match(read('src/styles/report.css'),/\.report-toc-links a \{[^}]*min-height:44px/);
});
test('keyboard focus is visible and skip link is revealed on focus',()=>{
 const s=read('src/styles/global.css');
 assert.match(s,/\.skip-link:focus \{[^}]*clip-path:none/);
 assert.match(s,/\.table-scroll:focus-visible \{[^}]*outline:2px/);
 assert.match(s,/#main:focus-visible \{[^}]*outline:2px/);
});
test('search retains an accessible visually hidden label, visible placeholder, short-query feedback and no-script access',()=>{
 const s=read('src/components/SiteSearch.astro');
 assert.match(s,/<label for="research-search" class="search-label">Search research/);
 assert.match(s,/<input id="research-search" type="search"[^>]*placeholder="Search articles, videos, sources…"/);
 assert.match(s,/\.search-label \{ position:absolute;[^}]*clip-path:inset\(50%\)/);
 assert.doesNotMatch(s,/\.search-label \{[^}]*(?:display:\s*none|visibility:\s*hidden)/);
 assert.match(s,/Enter at least two characters to search/);
 assert.match(s,/<noscript>[\s\S]*Browse all research/);
 assert.match(s,/role="status" aria-live="polite"/);
});
test('soundtrack choices are immediately visible without an animated or timed reveal',()=>{
 const s=read('src/components/HomeSoundtrack.astro');
 assert.match(s,/role="group" aria-labelledby="escape-prompt-question"/);
 assert.match(s,/data-soundtrack-choice="yes"[^>]*>YES<\/button>/);
 assert.match(s,/data-soundtrack-choice="no"[^>]*>NO<\/button>/);
 assert.doesNotMatch(s,/escape-reveal|visibility:\s*hidden|animation\s*:/);
 assert.match(s,/\.soundtrack-choices button:focus-visible \{[^}]*outline:/);
});
