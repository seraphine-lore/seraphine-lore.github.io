import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CHAMPION_PORTRAIT, CHAMPION_SOURCE } from '../src/lib/performance-assets.mjs';
import { optimiseHomepage, verifyAnalytics } from '../scripts/optimise-homepage.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const loaders = ['GoogleAnalytics', 'MicrosoftClarity', 'Mixpanel'].map(name =>
  read('src/components/' + name + '.astro').trim().replace('<script is:inline>', '<script>'));
const filename = 'HomeSoundtrack.astro_astro_type_script_index_0_lang.a-X.js';
const controller = '<script type="module" src="/_astro/' + filename + '"></script>';

function fixture(t, body, js = 'window.start()', extraHead = '', portrait) {
  const dist = mkdtempSync(join(tmpdir(), 'home-startup-'));
  t.after(() => rmSync(dist, { force: true, recursive: true }));
  const entry = join(dist, 'index.html');
  mkdirSync(join(dist, '_astro'));
  writeFileSync(join(dist, '_astro', filename), js);
  if (portrait) {
    mkdirSync(join(dist, 'images'));
    writeFileSync(join(dist, CHAMPION_PORTRAIT), portrait);
  }
  const head = '<head>' + loaders.join('') + extraHead + '</head>';
  const page = head + '<body class="home">' + body + '</body>';
  writeFileSync(entry, page);
  mkdirSync(join(dist, 'article'));
  writeFileSync(join(dist, 'article', 'index.html'), page);
  optimiseHomepage(dist);
  const result = readFileSync(entry, 'utf8');
  verifyAnalytics(result);
  assert.ok(result.startsWith(head));
  optimiseHomepage(dist);
  assert.equal(readFileSync(entry, 'utf8'), result);
  assert.equal(readFileSync(join(dist, 'article', 'index.html'), 'utf8'), page);
  assert.equal(readFileSync(join(dist, '_astro', filename), 'utf8'), js);
  if (portrait) assert.deepEqual(readFileSync(join(dist, CHAMPION_PORTRAIT)), portrait);
  return result;
}

test('production analytics guard rejects reordered, missing, delayed, modified or repeated loaders', () => {
  const page = '<head>' + loaders.join('') + '</head>';
  verifyAnalytics(page);
  assert.throws(() => verifyAnalytics('<head>' + [...loaders].reverse().join('') + '</head>'));
  for (const loader of loaders) {
    for (const replacement of ['', loader.replace('<script>', '<script defer>'), loader.replace('</script>', ' </script>'), loader + loader]) {
      assert.throws(() => verifyAnalytics(page.replace(loader, () => replacement)));
    }
  }
});

test('only the homepage wordmark embeds the original WebP bytes and keeps its dimensions', t => {
  const portrait = Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA', 'base64');
  const url = '/' + CHAMPION_PORTRAIT;
  const icon = '<img class="wordmark-icon" src="' + url + '" alt="Seraphine" width="40" height="40" decoding="async">';
  const other = '<img src="' + url + '"><!--' + icon + '-->';
  const favicon = '<link rel="icon" href="/favicon.png">';
  const page = fixture(t, icon + other, undefined, favicon, portrait);
  const embedded = icon.replace(url, 'data:image/webp;base64,' + portrait.toString('base64'));
  assert.ok(page.includes(embedded + other));
  const fallback = icon.replace(url, CHAMPION_SOURCE);
  assert.ok(fixture(t, fallback).includes(fallback));
});

test('only the standalone Astro soundtrack module is inlined, once, at its original location', t => {
  const other = '<script type="module" src="/_astro/other.js"></script>';
  const js = 'const text = "$&";window.start(text)';
  const page = fixture(t, other + controller + '<footer></footer>', js);
  assert.ok(page.includes(other + '<script type="module">' + js + '</script><footer>'));
  assert.ok(!page.includes(filename));
  for (const unsafe of ['import "./lib.js"', 'import("./lib.js")', 'export default true', 'const x = import.meta.url', 'const x = "</script>"']) {
    assert.ok(fixture(t, controller, unsafe).includes(controller));
  }
});

test('homepage sets native targets before initialisation and preserves dynamic link handling', t => {
  const raw = '<a href="/inside/" target="_blank" rel="noopener noreferrer">one</a>';
  const code = '<script type="module">const markup = ' + JSON.stringify(raw) + ';</script>';
  const extra = '<a href="mailto:example@example.org">mail</a><!--' + raw + '-->' + code;
  const page = fixture(t, raw + '<a href="#main" target="_blank">skip</a>' +
    '<a href="https://seraphine-lore.github.io/x/" target="_blank">two</a>' +
    '<a rel="nofollow" href="https://example.org/?x=1&amp;y=2">three</a>' +
    '<area href="//example.org/p"><a data-locale-suggestion hidden></a>' + extra);
  assert.ok(page.includes('data-static-link-targets'));
  assert.ok(page.includes(raw.replace('_blank', '_self')));
  assert.ok(page.includes('href="#main" target="_self"'));
  assert.ok(page.includes('href="https://seraphine-lore.github.io/x/" target="_self"'));
  assert.ok(page.includes('rel="nofollow noopener noreferrer" href="https://example.org/?x=1&amp;y=2" target="_blank"'));
  assert.ok(page.includes('<area href="//example.org/p" rel="noopener noreferrer" target="_blank">'));
  assert.ok(page.includes('<a data-locale-suggestion hidden></a>' + extra));
  const links = read('src/components/AllLinksNewTab.astro');
  assert.ok(links.includes("if (!document.body.hasAttribute('data-static-link-targets')) prepareSubtree(document)"));
  assert.ok(links.includes('new MutationObserver'));
  for (const event of ['click', 'auxclick']) assert.ok(links.includes("addEventListener('" + event + "', prepareActivatedLink, true)"));
});

test('base URLs and nonstandard link markup retain the browser fallback', t => {
  const raw = '<a href="/x" target="_blank">one</a>';
  const page = fixture(t, raw, '', '<base href="https://example.org/">');
  assert.ok(page.includes(raw));
  assert.ok(!page.includes('data-static-link-targets'));
  for (const tag of ["<a href='/x'>", '<a href="&#47;x">', '<a href="https://[">']) {
    const result = fixture(t, tag);
    assert.ok(result.includes(tag));
    assert.ok(!result.includes('data-static-link-targets'));
  }
});
