import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const script = read('src/components/Mixpanel.astro').match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function simulate({url = 'https://seraphine-lore.github.io/seraphine/?q=private#private', gpc = false, dnt = '0'} = {}) {
  const appended = [], listeners = {};
  const target = ({kind, href, component, role} = {}) => {
    const link = href ? {getAttribute: () => href} : null;
    const element = {
      open: true,
      closest(selector) {
        if (selector === 'a[href]') return link;
        if (selector === 'button, [role="button"]' && kind === 'button') return element;
        if (selector === 'select, input[type="checkbox"], input[type="radio"], input[type="range"]' &&
            ['select', 'checkbox', 'radio', 'range'].includes(kind)) return element;
        if (selector === 'form' && kind === 'form') return element;
        if (selector === '[data-site-search]' && component === 'site_search') return element;
        if (selector === '[data-locale-control]' && component === 'language_selector') return element;
        if (selector === '[data-home-soundtrack]' && component === 'soundtrack') return element;
        if (selector === '#biography-revision-viewer' && component === 'biography_revision') return element;
        if (selector === '#influencer-evidence-matrix' && component === 'evidence_matrix') return element;
        if (selector === 'details' && kind === 'details') return element;
        if (selector === 'audio, video' && kind === 'audio') return element;
        return null;
      },
      matches(selector) {
        return (selector === '[role="search"]' && role === 'search') ||
          (selector === 'details' && kind === 'details') ||
          (selector === 'audio, video' && kind === 'audio');
      }
    };
    return element;
  };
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
    const event = {type: 'click', button: 0, isTrusted: true, target: target({href}), ...overrides};
    listeners[event.type](event);
  };
  return {window, appended, listeners, click, target, run: () => runInNewContext(script, context)};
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

test('Mixpanel uses one automatic pageview path and enables privacy-masked replay', () => {
  const s = simulate();
  s.run(); s.run();
  assert.equal(s.appended.length, 1);
  assert.equal(s.appended[0].async, true);
  assert.equal(s.appended[0].referrerPolicy, 'no-referrer');
  assert.equal(s.appended[0].src, 'https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js');
  const [token, config] = s.window.mixpanel._i[0];
  assert.equal(token, '3a1be5732147a8fe89f39dac0cf7d45a');
  assert.equal(config.api_host, 'https://api-eu.mixpanel.com');
  assert.equal(config.track_pageview, false);
  assert.equal(config.consent_mode, 'no_consent_required');
  assert.equal(config.disable_persistence, false);
  assert.equal(config.ip, false);
  assert.equal(config.autocapture.pageview, 'url-with-path');
  assert.equal(config.autocapture.click, true);
  for (const key of ['dead_click', 'rage_click', 'input', 'scroll', 'submit', 'page_leave', 'capture_text_content']) {
    assert.equal(config.autocapture[key], false);
  }
  assert.ok(config.autocapture.block_selectors.includes('form'));
  assert.ok(config.autocapture.block_selectors.includes('[role="search"]'));
  assert.ok(config.autocapture.block_attrs.includes('href'));
  assert.equal(config.record_sessions_percent, 100);
  assert.equal(config.record_mask_all_text, true);
  assert.equal(config.record_mask_all_inputs, true);
  assert.equal(config.record_block_selector, 'img, video, iframe');
  assert.equal(config.record_console, false);
  assert.equal(config.record_network, false);
  assert.equal(config.record_heatmap_data, false);
  assert.equal(config.remote_settings_mode, 'disabled');
  assert.equal(config.batch_requests, false);
});

test('link tracking records internal paths and external hostnames without query strings or arbitrary fragments', () => {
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
  assert.equal(events.length, 5);
  assert.equal(events[0][1], 'Internal Link Clicked');
  assert.deepEqual(events[0][2], {source_path: '/seraphine/', destination_path: '/seraphine-skarner/', link_type: 'page'});
  assert.deepEqual(events[1][2], {source_path: '/seraphine/', destination_path: '/seraphine/', link_type: 'anchor', destination_anchor: 'evidence'});
  assert.deepEqual(events[2][2], {source_path: '/seraphine/', destination_path: '/seraphine/', link_type: 'anchor'});
  assert.equal(events[3][1], 'External Link Clicked');
  assert.deepEqual(events[3][2], {source_path: '/seraphine/', destination_host: 'example.com'});
  assert.equal(events[4][2].destination_path, '/middle-click/');
  assert.equal(events[0][3].transport, 'sendBeacon');
  assert.equal(events[0][3].send_immediately, true);
});

test('UI interaction events cover controls, search outcomes, disclosures and media without values', () => {
  const s = simulate(); s.run();
  const dispatch = (name, event) => s.listeners[name](event);
  dispatch('click', {isTrusted: true, button: 0, target: s.target({kind: 'button', component: 'soundtrack'})});
  dispatch('change', {isTrusted: true, target: s.target({kind: 'select', component: 'evidence_matrix'})});
  dispatch('change', {isTrusted: true, target: s.target({kind: 'search_input', component: 'site_search'})});
  dispatch('submit', {isTrusted: true, target: s.target({kind: 'form', role: 'search', component: 'site_search'})});
  dispatch('site-search-results', {
    target: s.target({component: 'site_search'}),
    detail: {outcome: 'results', resultCount: 3, query: 'must not be recorded'}
  });
  dispatch('site-search-results', {
    target: s.target({component: 'site_search'}),
    detail: {outcome: 'unknown', resultCount: 3}
  });
  dispatch('toggle', {isTrusted: true, target: s.target({kind: 'details'})});
  dispatch('play', {isTrusted: true, target: s.target({kind: 'audio', component: 'soundtrack'})});
  const events = JSON.parse(JSON.stringify(Array.from(s.window.mixpanel)));
  const tracked = events.filter(([method]) => method === 'track');
  assert.deepEqual(tracked.map(([, name]) => name), [
    'UI Interaction', 'UI Interaction', 'UI Interaction',
    'Research Search Completed', 'UI Interaction', 'UI Interaction'
  ]);
  assert.deepEqual(tracked[0][2], {
    source_path: '/seraphine/', interaction_type: 'button_click', component: 'soundtrack'
  });
  assert.deepEqual(tracked[1][2], {
    source_path: '/seraphine/', interaction_type: 'control_change', component: 'evidence_matrix'
  });
  assert.deepEqual(tracked[2][2], {
    source_path: '/seraphine/', interaction_type: 'search_submit', component: 'site_search'
  });
  assert.deepEqual(tracked[3][2], {
    source_path: '/seraphine/', search_outcome: 'results', result_count: 3
  });
  assert.deepEqual(tracked[4][2], {
    source_path: '/seraphine/', interaction_type: 'disclosure_open', component: 'disclosure'
  });
  assert.deepEqual(tracked[5][2], {
    source_path: '/seraphine/', interaction_type: 'media_play', component: 'soundtrack'
  });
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
