import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const script = read('src/components/Mixpanel.astro').match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function simulate({url = 'https://seraphine-lore.github.io/seraphine/?q=private#private', gpc = false, dnt = '0'} = {}) {
  const appended = [], listeners = {};
  const window = {location: new URL(url)};
  const document = {
    baseURI: url,
    createElement: () => ({}),
    head: {appendChild: tag => appended.push(tag)},
    addEventListener: (name, fn) => { listeners[name] = fn; },
    getElementById: id => id === 'evidence' ? {} : null
  };
  const context = {window, document, navigator: {globalPrivacyControl: gpc, doNotTrack: dnt}, URL};
  const click = (href, overrides = {}) => {
    const event = {type: 'click', button: 0, isTrusted: true, target: {closest: () => ({getAttribute: () => href})}, ...overrides};
    listeners[event.type](event);
  };
  return {window, appended, listeners, click, run: () => runInNewContext(script, context)};
}

test('all eleven document layouts initialise Mixpanel once alongside GA4 and Clarity', () => {
  const layouts = readdirSync(new URL('../src/layouts/', import.meta.url))
    .filter(name => name.endsWith('.astro'))
    .map(name => read('src/layouts/' + name))
    .filter(source => source.includes('<title>'));
  assert.equal(layouts.length, 11);
  for (const source of layouts) {
    assert.equal((source.match(/<Mixpanel\s*\/>/g) || []).length, 1);
    assert.ok(source.indexOf('<Mixpanel />') < source.indexOf('</head>'));
    assert.ok(source.includes('<GoogleAnalytics />'));
    assert.ok(source.includes('<MicrosoftClarity />'));
  }
});

test('Mixpanel uses EU ingestion, automatic pageviews and anonymous storage-free measurement', () => {
  const s = simulate();
  s.run(); s.run();
  assert.equal(s.appended.length, 1);
  assert.equal(s.appended[0].async, true);
  assert.equal(s.appended[0].referrerPolicy, 'no-referrer');
  assert.equal(s.appended[0].src, 'https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js');
  const [token, config] = s.window.mixpanel._i[0];
  assert.equal(token, '3a1be5732147a8fe89f39dac0cf7d45a');
  assert.equal(config.api_host, 'https://api-eu.mixpanel.com');
  assert.equal(config.track_pageview, true);
  assert.equal(config.consent_mode, 'exempt');
  assert.equal(config.disable_persistence, true);
  assert.equal(config.ip, false);
  assert.equal(config.autocapture.pageview, 'url-with-path');
  assert.equal(config.autocapture.click, true);
  for (const key of ['dead_click', 'rage_click', 'input', 'scroll', 'submit', 'page_leave', 'capture_text_content']) {
    assert.equal(config.autocapture[key], false);
  }
  assert.ok(config.autocapture.block_selectors.includes('form'));
  assert.ok(config.autocapture.block_selectors.includes('[role="search"]'));
  assert.ok(config.autocapture.block_attrs.includes('href'));
  for (const key of ['$pageX', '$pageY', '$viewportWidth', '$viewportHeight']) {
    assert.ok(config.consent_exempt_allowlist.properties.includes(key));
  }
  for (const key of ['distinct_id', '$device_id', '$elements', '$el_text', '$screenX', '$screenY']) {
    assert.ok(!config.consent_exempt_allowlist.properties.includes(key));
  }
  assert.equal(config.record_sessions_percent, 0);
  assert.equal(config.record_heatmap_data, false);
  assert.equal(config.remote_settings_mode, 'disabled');
  assert.equal(config.batch_requests, false);
  assert.equal(config.consent_exempt_allowlist.events[0], 'Internal Link Clicked');
});

test('internal link tracking records origin and destination paths, not query strings or arbitrary fragments', () => {
  const s = simulate(); s.run();
  s.click('/seraphine-skarner/?private=secret#other');
  s.click('#evidence');
  s.click('#private');
  s.click('https://example.com/');
  s.click('mailto:example@example.com');
  s.click('/untrusted/', {isTrusted: false});
  s.click('/middle-click/', {type: 'auxclick', button: 1});
  s.click('/right-click/', {type: 'auxclick', button: 2});
  const events = JSON.parse(JSON.stringify(Array.from(s.window.mixpanel)));
  assert.equal(events.length, 4);
  assert.equal(events[0][0], 'track');
  assert.equal(events[0][1], 'Internal Link Clicked');
  assert.deepEqual(events[0][2], {source_path: '/seraphine/', destination_path: '/seraphine-skarner/', link_type: 'page'});
  assert.deepEqual(events[1][2], {source_path: '/seraphine/', destination_path: '/seraphine/', link_type: 'anchor', destination_anchor: 'evidence'});
  assert.deepEqual(events[2][2], {source_path: '/seraphine/', destination_path: '/seraphine/', link_type: 'anchor'});
  assert.equal(events[3][2].destination_path, '/middle-click/');
  assert.equal(events[0][3].transport, 'sendBeacon');
  assert.equal(events[0][3].send_immediately, true);
});

test('Mixpanel honours GPC, DNT and the production hostname', () => {
  for (const options of [{gpc: true}, {dnt: '1'}, {dnt: 'yes'}, {url: 'http://localhost:4321/'}]) {
    const s = simulate(options); s.run();
    assert.equal(s.appended.length, 0);
    assert.equal(s.window.mixpanel, undefined);
    assert.equal(Object.keys(s.listeners).length, 0);
  }
});

test('release metadata remains synchronised', () => {
  const pkg = JSON.parse(read('package.json')), lock = JSON.parse(read('package-lock.json'));
  assert.equal(lock.version, pkg.version);
  assert.equal(lock.packages[''].version, pkg.version);
});
