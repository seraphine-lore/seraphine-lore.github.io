import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const component = read('src/components/MicrosoftClarity.astro');
const script = component.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function simulate({hostname = 'seraphine-lore.github.io', gpc = false, dnt = '0', search = '', hash = ''} = {}) {
  const appended = [];
  const attributes = {};
  const window = { location: { hostname, search, hash } };
  const document = {
    documentElement: { setAttribute: (name, value) => { attributes[name] = value; } },
    createElement: name => { assert.equal(name, 'script'); return {}; },
    head: { appendChild: tag => {
      assert.equal(attributes['data-clarity-mask'], 'true');
      assert.equal(window.clarity.q[0][0], 'consentv2');
      appended.push(tag);
    }}
  };
  const context = { window, document, navigator: {globalPrivacyControl: gpc, doNotTrack: dnt} };
  return { window, appended, attributes, run: () => runInNewContext(script, context) };
}

test('all eleven document layouts include one shared Clarity component alongside GA4', () => {
  const layouts = readdirSync(new URL('../src/layouts/', import.meta.url))
    .filter(name => name.endsWith('.astro'))
    .map(name => read('src/layouts/' + name))
    .filter(source => source.includes('<title>'));
  assert.equal(layouts.length, 11);
  for (const source of layouts) {
    assert.equal((source.match(/<MicrosoftClarity\s*\/>/g) || []).length, 1);
    assert.ok(source.indexOf('<MicrosoftClarity />') < source.indexOf('</head>'));
    assert.ok(source.includes('<GoogleAnalytics />'));
  }
});

test('Clarity is asynchronous and masked with storage denied before loading', () => {
  const s = simulate();
  s.run(); s.run();
  assert.equal(s.appended.length, 1);
  assert.equal(s.appended[0].src, 'https://www.clarity.ms/tag/zvyuf1ciy3');
  assert.equal(s.appended[0].async, true);
  assert.equal(s.attributes['data-clarity-mask'], 'true');
  const consent = s.window.clarity.q[0][1];
  assert.equal(consent.analytics_Storage, 'denied');
  assert.equal(consent.ad_Storage, 'denied');
});

test('Clarity skips non-production, privacy signals and query or fragment URLs', () => {
  for (const options of [{hostname: 'localhost'}, {gpc: true}, {dnt: '1'}, {search: '?q=private'}, {hash: '#private'}]) {
    const s = simulate(options);
    s.run();
    assert.equal(s.appended.length, 0);
    assert.equal(s.window.clarity, undefined);
  }
});

test('release package and lockfile versions agree', () => {
  const p = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.equal(lock.version, p.version);
  assert.equal(lock.packages[''].version, p.version);
});
