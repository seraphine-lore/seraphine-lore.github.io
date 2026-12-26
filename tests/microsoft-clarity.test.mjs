import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const component = read('src/components/MicrosoftClarity.astro');
const script = component.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function simulate({hostname = 'seraphine-lore.github.io', gpc = false, dnt = '0', search = '', hash = ''} = {}) {
  const appended = [], listeners = {};
  const maskedFields = ['input', 'textarea', 'select', 'contenteditable'].map(() => {
    const field = {};
    field.setAttribute = (name, value) => { field[name] = value; };
    return field;
  });
  const attributes = {};
  const window = { location: { hostname, search, hash } };
  const document = {
    documentElement: { setAttribute: (name, value) => { attributes[name] = value; } },
    querySelectorAll: selector => {
      assert.equal(selector, 'input, textarea, select, [contenteditable="true"]');
      return maskedFields;
    },
    addEventListener: (name, fn) => { listeners[name] = fn; },
    createElement: name => { assert.equal(name, 'script'); return {}; },
    head: { appendChild: tag => {
      assert.equal(attributes['data-clarity-mask'], undefined);
      assert.ok(maskedFields.every(field => field['data-clarity-mask'] === 'true'));
      assert.equal(window.clarity.q[0][0], 'consentv2');
      appended.push(tag);
    }}
  };
  const context = { window, document, navigator: {globalPrivacyControl: gpc, doNotTrack: dnt} };
  const target = kind => ({
    matches: selector => {
      if (selector === '#revision-selector') return kind === 'revision';
      if (selector === '[data-matrix-creator], [data-matrix-finding]') return kind === 'matrix';
      if (selector === 'details') return kind === 'details';
      if (selector === '[data-soundtrack-audio]') return kind === 'audio';
      return false;
    },
    closest: selector => kind === 'language' &&
      selector === '[data-locale-control] a[data-choice], [data-locale-suggestion]' ? true : null,
    open: true
  });
  return { window, appended, attributes, listeners, maskedFields, target, run: () => runInNewContext(script, context) };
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

test('Clarity records page content while masking form fields before loading', () => {
  const s = simulate();
  s.run(); s.run();
  assert.equal(s.appended.length, 1);
  assert.equal(s.appended[0].src, 'https://www.clarity.ms/tag/zvyuf1ciy3');
  assert.equal(s.appended[0].async, true);
  assert.equal(s.attributes['data-clarity-mask'], undefined);
  assert.ok(s.maskedFields.every(field => field['data-clarity-mask'] === 'true'));
  const consent = s.window.clarity.q[0][1];
  assert.equal(consent.analytics_Storage, 'denied');
  assert.equal(consent.ad_Storage, 'denied');
});

test('Clarity skips non-production, privacy signals and query URLs', () => {
  for (const options of [{hostname: 'localhost'}, {gpc: true}, {dnt: '1'}, {dnt: 'yes'}, {search: '?q=private'}]) {
    const s = simulate(options);
    s.run();
    assert.equal(s.appended.length, 0);
    assert.equal(s.window.clarity, undefined);
  }
  const hash = simulate({hash: '#research'});
  hash.run();
  assert.equal(hash.appended.length, 1);
});

test('Clarity custom events record interaction categories without user-entered values', () => {
  const s = simulate(); s.run();
  const dispatch = (name, kind, extra = {}) => s.listeners[name]({
    isTrusted: true, target: s.target(kind), ...extra
  });
  dispatch('site-search-results', 'search', {detail: {outcome: 'results', resultCount: 4, query: 'private'}});
  dispatch('site-search-results', 'search', {detail: {outcome: 'empty', resultCount: 0}});
  dispatch('site-search-results', 'search', {detail: {outcome: 'invalid', query: 'private'}});
  dispatch('change', 'revision');
  dispatch('change', 'matrix');
  dispatch('change', 'matrix', {isTrusted: false});
  dispatch('click', 'language');
  dispatch('toggle', 'details');
  dispatch('play', 'audio');
  dispatch('pause', 'audio');
  const events = s.window.clarity.q.slice(1);
  assert.deepEqual(Array.from(events, ([method, name]) => [method, name]), [
    ['event', 'research_search_results'],
    ['event', 'research_search_no_results'],
    ['event', 'biography_revision_changed'],
    ['event', 'evidence_matrix_filter_changed'],
    ['event', 'language_selected'],
    ['event', 'disclosure_opened'],
    ['event', 'soundtrack_play'],
    ['event', 'soundtrack_pause']
  ]);
});

test('release package and lockfile versions agree', () => {
  const p = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.equal(lock.version, p.version);
  assert.equal(lock.packages[''].version, p.version);
});
