import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const component = read('src/components/GoogleAnalytics.astro');
const script = component.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function simulate(hostname = 'seraphine-lore.github.io', gpc = false) {
  const origin = 'https://' + hostname;
  const appended = [];
  const window = { location: { hostname, origin, pathname: '/seraphine-build/', search: '?q=private', hash: '#private' } };
  const document = {
    referrer: 'https://www.google.com/search?q=private',
    createElement: name => { assert.equal(name, 'script'); return {}; },
    head: { appendChild: tag => appended.push(tag) }
  };
  const context = { window, document, navigator: { globalPrivacyControl: gpc }, URL, Date };
  return { window, appended, run: () => runInNewContext(script, context) };
}

test('all eleven document layouts include one shared analytics component', () => {
  const layouts = readdirSync(new URL('../src/layouts/', import.meta.url))
    .filter(name => name.endsWith('.astro'))
    .map(name => read('src/layouts/' + name))
    .filter(source => source.includes('<title>'));
  assert.equal(layouts.length, 11);
  for (const source of layouts) {
    assert.equal((source.match(/<GoogleAnalytics\s*\/>/g) || []).length, 1);
    assert.ok(source.indexOf('<GoogleAnalytics />') < source.indexOf('</head>'));
  }
});

test('GA4 loads asynchronously once, with analytics storage granted and advertising denied', () => {
  const s = simulate();
  s.run(); s.run();
  assert.equal(s.appended.length, 1);
  assert.equal(s.appended[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-YV1HZW885M');
  assert.equal(s.appended[0].async, true);
  const commands = s.window.dataLayer.map(entry => Array.from(entry));
  assert.equal(commands[0][0], 'consent');
  assert.equal(commands[0][2].analytics_storage, 'granted');
  assert.equal(commands[0][2].ad_storage, 'denied');
  assert.equal(commands[0][2].ad_user_data, 'denied');
  assert.equal(commands[0][2].ad_personalization, 'denied');
  const config = commands.find(entry => entry[0] === 'config');
  assert.equal(config[1], 'G-YV1HZW885M');
  assert.equal(config[2].allow_google_signals, false);
  assert.equal(config[2].allow_ad_personalization_signals, false);
  assert.equal(config[2].page_location, 'https://seraphine-lore.github.io/seraphine-build/');
  assert.equal(config[2].page_referrer, 'https://www.google.com');
});

test('analytics skips local previews and Global Privacy Control', () => {
  for (const s of [simulate('localhost'), simulate('seraphine-lore.github.io', true)]) {
    s.run();
    assert.equal(s.appended.length, 0);
    assert.equal(s.window.dataLayer, undefined);
  }
});
