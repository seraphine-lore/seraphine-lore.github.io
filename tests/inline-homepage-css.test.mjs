import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inlineHomepageCss } from '../scripts/inline-homepage-css.mjs';

function fixture(t, html, styles) {
  const dist = mkdtempSync(join(tmpdir(), 'homepage-css-'));
  t.after(() => rmSync(dist, { recursive: true, force: true }));
  mkdirSync(join(dist, '_astro'));
  writeFileSync(join(dist, 'index.html'), html);
  for (const [file, css] of Object.entries(styles)) {
    writeFileSync(join(dist, '_astro', file), css);
  }
  return dist;
}

test('inlines homepage CSS in order without rewriting analytics, body or shared files', t => {
  const first = '<link rel="stylesheet" href="/_astro/global.a-b.css">';
  const second = '<link rel="stylesheet" href="/_astro/index.c_d.css">';
  const scripts = ['GoogleAnalytics', 'MicrosoftClarity', 'Mixpanel'].map(name =>
    readFileSync(new URL(`../src/components/${name}.astro`, import.meta.url), 'utf8')
  ).join('');
  const head = `<head>${scripts}<script>const example = '${first}'</script>`;
  const body = `</head><body>${second}</body>`;
  const html = head + first + second + body;
  const dist = fixture(t, html, { 'global.a-b.css': 'p{color:red}', 'index.c_d.css': 'p{color:blue}' });
  mkdirSync(join(dist, 'article'));
  writeFileSync(join(dist, 'article', 'index.html'), html);

  inlineHomepageCss(dist);
  inlineHomepageCss(dist);
  assert.equal(readFileSync(join(dist, 'index.html'), 'utf8'),
    head + '<style>p{color:red}</style><style>p{color:blue}</style>' + body);
  assert.equal(readFileSync(join(dist, 'article', 'index.html'), 'utf8'), html);
  assert.equal(readFileSync(join(dist, '_astro', 'global.a-b.css'), 'utf8'), 'p{color:red}');
});

test('leaves conditional, external and location-dependent stylesheets alone', t => {
  const html = '<head><link rel="stylesheet" href="/_astro/print.css" media="print">' +
    '<link rel="stylesheet" href="https://example.org/style.css">' +
    '<link rel="stylesheet" href="/_astro/font.css">' +
    '<link rel="stylesheet" href="/_astro/import.css">' +
    '<link rel="stylesheet" href="/_astro/content.css"></head>';
  const dist = fixture(t, html, {
    'font.css': '@font-face{src:url(./web.woff2)}',
    'import.css': '@import "./theme.css";',
    'content.css': 'p:after{content:"</style>"}'
  });
  inlineHomepageCss(dist);
  assert.equal(readFileSync(join(dist, 'index.html'), 'utf8'), html);
});
