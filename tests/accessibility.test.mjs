import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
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
test('link normalisation keeps same-origin navigation in the same tab',()=>{
 assert.match(read('src/components/AllLinksNewTab.astro'),/destination\.origin === window\.location\.origin \? '_self' : '_blank'/);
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
