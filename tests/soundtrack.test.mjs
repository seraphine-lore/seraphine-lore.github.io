import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createSoundtrackController, playbackPosition, validPlaybackState } from '../src/lib/soundtrack.mjs';

class AudioDouble extends EventTarget {
  paused = true;
  ended = false;
  currentTime = 0;
  duration = 180;
  readyState = 1;
  volume = 1;
  muted = false;
  loop = false;
  blocked = false;
  playCalls = 0;
  defer = false;
  async play() {
    ++this.playCalls;
    if (this.blocked) throw new DOMException('Browser requires user activation', 'NotAllowedError');
    this.paused = false;
    this.dispatchEvent(new Event('play'));
    if (this.defer) return new Promise((resolve) => { this.finishPlay = () => { this.dispatchEvent(new Event('playing')); resolve(); }; });
    this.dispatchEvent(new Event('playing'));
  }
  pause() {
    if (this.paused) return;
    this.paused = true;
    this.dispatchEvent(new Event('pause'));
  }
}

function world({ storage = true, deferUntilActivated = false } = {}) {
  let state = null;
  let time = 100_000;
  const tabs = [];
  return {
    tick(milliseconds) { time += milliseconds; },
    state: () => state,
    tab(id, options = {}) {
      const audio = new AudioDouble();
      Object.assign(audio, options);
      const tab = { id, audio, visible: true, mode: null, prepared: 0 };
      tab.controller = createSoundtrackController({
        audio, id, now: () => time, deferUntilActivated,
        prepareAudio: () => { ++tab.prepared; },
        readState: () => storage ? state : null,
        writeState: (value) => { if (storage) state = structuredClone(value); },
        broadcast: (value) => {
          for (const other of tabs) if (other.id !== id) other.controller.receive(structuredClone(value));
        },
        visible: () => tab.visible,
        render: (mode) => { tab.mode = mode; },
      });
      tabs.push(tab);
      return tab;
    },
  };
}

test('autoplay loops at a moderate default volume and carries position and volume into a new tab', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  assert.equal(first.mode, 'playing');
  assert.equal(first.audio.loop, true);
  assert.equal(first.audio.volume, .35);
  first.audio.currentTime = 42;
  first.audio.volume = .2;
  first.audio.dispatchEvent(new Event('volumechange'));
  site.tick(500);
  const next = site.tab('next');
  await next.controller.start();
  assert.equal(next.audio.currentTime, 42.5);
  assert.equal(next.audio.volume, .2);
  assert.equal(next.audio.paused, false);
  assert.equal(first.audio.paused, true);
  assert.equal(first.mode, 'elsewhere');
  assert.equal(site.state().owner, 'next');
});

test('blocked autoplay leaves the previous tab playing, including after later progress updates', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  const next = site.tab('next', { blocked: true });
  await next.controller.start();
  assert.equal(next.mode, 'blocked');
  assert.equal(first.audio.paused, false);
  site.tick(1500);
  first.audio.currentTime = 1.5;
  first.audio.dispatchEvent(new Event('timeupdate'));
  assert.equal(next.mode, 'blocked');
  next.audio.blocked = false;
  next.controller.retryBlocked();
  await Promise.resolve();
  assert.equal(next.mode, 'playing');
  assert.equal(first.audio.paused, true);
});

test('old-tab progress cannot cancel a slow successful handoff', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  const next = site.tab('next', { defer: true });
  const starting = next.controller.start();
  site.tick(1500);
  first.audio.currentTime = 1.5;
  first.audio.dispatchEvent(new Event('timeupdate'));
  assert.equal(next.mode, 'starting');
  assert.equal(next.audio.paused, false);
  next.audio.finishPlay();
  await starting;
  assert.equal(next.mode, 'playing');
  assert.equal(next.audio.currentTime, 1.5);
  assert.equal(first.audio.paused, true);
});

test('native Play can finish buffering despite progress messages from the previous tab', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  const next = site.tab('next', { defer: true });
  const starting = next.audio.play();
  site.tick(2000);
  first.audio.currentTime = 25;
  first.audio.dispatchEvent(new Event('timeupdate'));
  assert.equal(next.mode, 'starting');
  assert.equal(next.audio.paused, false);
  next.audio.finishPlay();
  await starting;
  assert.equal(next.mode, 'playing');
  assert.equal(next.audio.currentTime, 25);
  assert.equal(first.audio.paused, true);
});

test('a no-storage state response during initial loading becomes the handoff baseline', async () => {
  const site = world({ storage: false });
  const first = site.tab('first');
  await first.controller.start();
  first.audio.currentTime = 30;
  first.audio.dispatchEvent(new Event('seeked'));
  const next = site.tab('next', { defer: true });
  const starting = next.controller.start();
  next.controller.receive(first.controller.getState());
  assert.equal(next.audio.paused, false);
  next.audio.finishPlay();
  await starting;
  assert.equal(next.audio.currentTime, 30);
  assert.equal(first.audio.paused, true);
});

test('a native deliberate pause survives navigation and unrelated interactions; native Play resumes', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  first.audio.pause();
  assert.equal(site.state().kind, 'paused');
  const next = site.tab('next');
  await next.controller.start();
  next.controller.retryBlocked();
  next.controller.visibilityChanged();
  assert.equal(next.audio.playCalls, 0);
  await next.audio.play();
  assert.equal(next.mode, 'playing');
  assert.equal(site.state().kind, 'playing');
});

test('leaving a playing page releases its exact position for the next page', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  first.audio.currentTime = 64;
  first.controller.leave();
  assert.equal(site.state().kind, 'released');
  assert.equal(site.state().position, 64);
  const next = site.tab('next');
  await next.controller.start();
  assert.equal(next.audio.currentTime, 64);
  assert.equal(next.mode, 'playing');
});

test('stale cross-tab messages cannot stop the latest successful player', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  const stale = structuredClone(site.state());
  const next = site.tab('next');
  await next.controller.start();
  next.controller.receive(stale);
  assert.equal(next.audio.paused, false);
  assert.equal(next.mode, 'playing');
});

test('cross-tab ownership still works through messages when local storage is unavailable', async () => {
  const site = world({ storage: false });
  const first = site.tab('first');
  const next = site.tab('next');
  await first.controller.start();
  first.audio.currentTime = 20;
  first.audio.dispatchEvent(new Event('seeked'));
  await next.controller.start();
  assert.equal(next.audio.currentTime, 20);
  assert.equal(first.audio.paused, true);
  assert.equal(next.audio.paused, false);
});

test('background pages wait until visible instead of stealing playback', async () => {
  const site = world();
  const first = site.tab('first');
  await first.controller.start();
  const next = site.tab('next');
  next.visible = false;
  await next.controller.start();
  assert.equal(next.audio.playCalls, 0);
  assert.equal(first.audio.paused, false);
  next.visible = true;
  next.controller.visibilityChanged();
  await Promise.resolve();
  assert.equal(next.mode, 'playing');
  assert.equal(first.audio.paused, true);
});

test('restored positions wrap at the loop boundary and old snapshots do not invent elapsed playback', () => {
  const state = { position: 179, kind: 'playing', updatedAt: 1000 };
  assert.equal(playbackPosition(state, 180, 3000), 1);
  assert.equal(playbackPosition(state, 180, 3_000_000), 179);
  assert.equal(validPlaybackState({ ...state, version: 1 }), null);
  assert.equal(validPlaybackState(null), null);
});

test('ESCAPE? presents only YES and NO, activating the same soundtrack handler', () => {
  const source = readFileSync(new URL('../src/components/HomeSoundtrack.astro', import.meta.url), 'utf8');
  assert.match(source, /<strong id="escape-prompt-question">ESCAPE\?<\/strong>/);
  assert.equal((source.match(/data-soundtrack-choice="(?:yes|no)"/g) || []).length, 2);
  assert.match(source, /choices\.forEach\(choice => choice\.addEventListener\('click', playSoundtrack\)\)/);
  assert.match(source, /void controller\.activate\(\)/);
  assert.match(source, /deferUntilActivated: true/);
  assert.match(source, /audio\.src = source/);
  assert.doesNotMatch(source, /data-soundtrack-toggle|soundtrack-toggle|>PAUSE</);
  assert.match(source, /Either plays ♫/);
  assert.match(source, /<audio loop preload="none" data-src=\{audioUrl\}/);
  assert.doesNotMatch(source.match(/<audio[^>]*>/)?.[0] || '', /\ssrc=/);
});

test('first visit performs no media preparation or playback until ESCAPE is chosen', async () => {
  const site = world({ deferUntilActivated: true });
  const first = site.tab('first');
  await first.controller.start();
  first.controller.visibilityChanged();
  first.controller.retryBlocked();
  assert.equal(first.prepared, 0);
  assert.equal(first.audio.playCalls, 0);
  await first.controller.activate();
  assert.equal(first.prepared, 1);
  assert.equal(first.mode, 'playing');
  assert.equal(first.audio.loop, true);
});

test('activated listeners resume across pages and explicit pause requires a new choice', async () => {
  const site = world({ deferUntilActivated: true });
  const first = site.tab('first');
  await first.controller.activate();
  first.audio.currentTime = 37;
  first.controller.leave();
  const next = site.tab('next');
  await next.controller.start();
  assert.equal(next.prepared, 1);
  assert.equal(next.audio.currentTime, 37);
  next.audio.pause();
  const third = site.tab('third');
  await third.controller.start();
  assert.equal(third.prepared, 0);
  await third.controller.activate();
  assert.equal(third.mode, 'playing');
});

test('blocked returning playback remains retryable after real user interaction', async () => {
  const site = world({ deferUntilActivated: true });
  const first = site.tab('first');
  await first.controller.activate();
  const second = site.tab('second', { blocked: true });
  await second.controller.start();
  assert.equal(second.mode, 'blocked');
  assert.equal(first.audio.paused, false);
  second.audio.blocked = false;
  second.controller.retryBlocked();
  await Promise.resolve();
  assert.equal(second.mode, 'playing');
  assert.equal(first.audio.paused, true);
});


test('CTO statement ESCAPE choices and fallback use Metroid Prime 2 Escape', () => {
  const source = readFileSync(new URL('../src/pages/cto-legal-statement.astro', import.meta.url), 'utf8');
  assert.ok(source.includes("const videoUrl = 'https://www.youtube.com/watch?v=MiK02HiLtpE';"));
  assert.ok(source.includes("const embedUrl = 'https://www.youtube-nocookie.com/embed/MiK02HiLtpE?autoplay=1&playsinline=1';"));
  const section = source.split('<section class="escape" aria-labelledby="escape-heading">')[1].split('</section>')[0];
  assert.equal((section.match(/aria-controls="escape-player"/g) || []).length, 2);
  assert.ok(section.includes('data-embed-url={embedUrl}'));
  assert.equal((section.match(/href=\{videoUrl\}/g) || []).length, 3);
});

test('opening the technical context starts ESCAPE music through the existing activation handler', () => {
  const source = readFileSync(new URL('../src/components/HomeSoundtrack.astro', import.meta.url), 'utf8');
  assert.match(source, /document\.querySelectorAll<HTMLDetailsElement>\('details\.recommended-context'\)/);
  assert.match(source, /details\.querySelector\('summary'\)\?\.addEventListener\('click', \(\) => \{\s*if \(!details\.open\) playSoundtrack\(\);/);
  assert.match(source, /const playSoundtrack = \(\) => \{ void controller\.activate\(\); \}/);
});
