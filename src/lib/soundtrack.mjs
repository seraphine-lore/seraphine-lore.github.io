// Native media policy: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
// Successful playback claims ownership; a blocked new tab never silences the old one.
export const SOUNDTRACK_STORAGE_KEY = 'huntthetruth.soundtrack.playback.v2';

export function validPlaybackState(value) {
  if (!value || value.version !== 2 || typeof value.owner !== 'string' || !value.owner ||
      !['playing', 'paused', 'released'].includes(value.kind) ||
      !Number.isFinite(value.claimAt) || !Number.isFinite(value.updatedAt) ||
      !Number.isInteger(value.sequence) || value.sequence < 0 ||
      !Number.isFinite(value.position) || value.position < 0 ||
      !Number.isFinite(value.volume) || value.volume < 0 || value.volume > 1 ||
      typeof value.muted !== 'boolean') return null;
  return value;
}

export function comparePlaybackStates(a, b) {
  if (!b) return 1;
  if (a.claimAt !== b.claimAt) return a.claimAt - b.claimAt;
  if (a.owner !== b.owner) return a.owner < b.owner ? -1 : 1;
  return a.sequence - b.sequence;
}

export function playbackPosition(state, duration, now = Date.now()) {
  if (!state) return 0;
  const elapsed = Math.max(0, (now - state.updatedAt) / 1000);
  // Old snapshots resume where they stopped; never infer hours of unheard playback.
  const position = state.position + (state.kind === 'playing' && elapsed < 30 ? elapsed : 0);
  return Number.isFinite(duration) && duration > 0 ? position % duration : position;
}

export function createSoundtrackController({
  audio, id, readState = () => null, writeState = () => {}, broadcast = () => {},
  visible = () => true, render = () => {}, now = Date.now,
  deferUntilActivated = false, prepareAudio = () => {},
}) {
  let latest = validPlaybackState(readState());
  let mode = 'idle';
  let activated = !deferUntilActivated || Boolean(latest);
  let request = 0;
  let suppressedPauses = 0;
  let suppressPlaying = false;
  let leaving = false;
  let pending = false;
  let lastSaved = 0;
  let userPaused = latest?.kind === 'paused';
  const messages = {
    starting: 'Starting soundtrack…',
    playing: 'Playing on repeat. Pause or change the volume using the player.',
    paused: 'Paused. Press Play to continue.',
    blocked: 'Your browser blocked automatic sound. Press Play or interact with this page to start.',
    elsewhere: 'Music continues in another tab. Press Play to listen here.',
    error: 'The soundtrack could not load. Press Play to try again.',
  };
  const show = (next) => {
    if (mode === next) return;
    mode = next;
    render(next, messages[next]);
  };
  const ownsPlayback = () => latest?.owner === id;
  const restore = () => {
    if (!latest) return;
    audio.volume = latest.volume;
    audio.muted = latest.muted;
    if (audio.readyState >= 1) {
      try { audio.currentTime = playbackPosition(latest, audio.duration, now()); }
      catch { /* Metadata may be replaced while a new source loads. */ }
    }
  };
  audio.loop = true;
  audio.volume = latest?.volume ?? .35;
  audio.muted = latest?.muted ?? false;
  restore();

  const pauseForHandoff = () => {
    suppressPlaying = true;
    ++request;
    pending = false;
    if (!audio.paused) {
      ++suppressedPauses;
      audio.pause();
    }
  };
  const publish = (kind, newClaim = false) => {
    const stored = validPlaybackState(readState());
    if (stored && comparePlaybackStates(stored, latest) > 0) {
      if (newClaim) latest = stored;
      else receive(stored);
    }
    if (!newClaim && !ownsPlayback()) return;
    const time = now();
    latest = {
      version: 2, owner: id, kind,
      claimAt: newClaim ? Math.max(time, (latest?.claimAt ?? 0) + 1) : latest.claimAt,
      sequence: newClaim ? 0 : latest.sequence + 1,
      updatedAt: time, position: Math.max(0, audio.currentTime || 0),
      volume: audio.volume, muted: audio.muted,
    };
    lastSaved = time;
    writeState(latest);
    broadcast(latest);
  };
  function receive(value) {
    const state = validPlaybackState(value);
    if (!state || state.owner === id || comparePlaybackStates(state, latest) <= 0) return;
    const hadState = latest !== null;
    const sameOwner = latest?.owner === state.owner && latest?.claimAt === state.claimAt;
    latest = state;
    userPaused = state.kind === 'paused';
    // The previous tab may keep sending progress while this tab is still loading.
    // Those heartbeats must not cancel its pending play request or its blocked-play retry.
    const awaitingPlayback = pending || (mode === 'starting' && !audio.paused);
    if ((sameOwner || !hadState) && state.kind === 'playing' && awaitingPlayback) return;
    if (state.kind !== 'released') {
      const wasBlocked = mode === 'blocked';
      pauseForHandoff();
      restore();
      show(userPaused ? 'paused' : wasBlocked ? 'blocked' : 'elsewhere');
    } else if (!leaving && visible() && audio.paused) {
      restore();
      void start();
    }
  }
  async function start(explicit = false) {
    if (leaving || pending || !audio.paused) return;
    const saved = validPlaybackState(readState());
    if (saved && comparePlaybackStates(saved, latest) > 0) latest = saved;
    userPaused = latest?.kind === 'paused';
    if (userPaused && !explicit) { show('paused'); return; }
    // A first visit waits for ESCAPE? before preparing the media source.
    if (deferUntilActivated && !activated && !latest && !explicit) return;
    if (!visible()) { show(latest?.kind === 'playing' ? 'elsewhere' : 'blocked'); return; }
    activated = true;
    if (explicit) userPaused = false;
    restore();
    suppressPlaying = false;
    pending = true;
    const current = ++request;
    show('starting');
    try {
      prepareAudio();
      await audio.play();
    } catch (error) {
      if (current !== request || leaving) return;
      if (error?.name === 'NotAllowedError') show('blocked');
      else if (error?.name !== 'AbortError') show('error');
    } finally {
      if (current === request) pending = false;
    }
  }
  audio.addEventListener('loadedmetadata', () => { if (audio.paused || mode === 'starting') restore(); });
  audio.addEventListener('play', () => {
    // Includes the native control: an explicit Play always overrides a deliberate pause.
    userPaused = false;
    suppressPlaying = false;
    show('starting');
  });
  audio.addEventListener('playing', () => {
    if (leaving || suppressPlaying) { pauseForHandoff(); return; }
    userPaused = false;
    // Loading may take seconds: join the latest position, not the initial stale snapshot.
    if (!ownsPlayback()) restore();
    publish('playing', !ownsPlayback() || latest?.kind !== 'playing');
    if (!audio.paused && ownsPlayback()) show('playing');
  });
  audio.addEventListener('pause', () => {
    if (suppressedPauses) { --suppressedPauses; return; }
    if (leaving || audio.ended) return;
    ++request;
    pending = false;
    userPaused = true;
    publish('paused', !ownsPlayback());
    show('paused');
  });
  const save = () => {
    if (leaving || !ownsPlayback()) return;
    publish(audio.paused ? 'paused' : 'playing');
  };
  audio.addEventListener('timeupdate', () => {
    if (now() - lastSaved >= 1000) save();
  });
  audio.addEventListener('seeked', save);
  audio.addEventListener('volumechange', save);
  audio.addEventListener('error', () => { ++request; pending = false; show('error'); });

  return {
    start, activate: () => start(true), receive, ownsPlayback, getState: () => latest,
    retryBlocked() { if (mode === 'blocked' && !userPaused) void start(); },
    visibilityChanged() {
      if (!visible()) { save(); return; }
      if (!userPaused && audio.paused && ['elsewhere', 'blocked', 'idle'].includes(mode)) void start();
    },
    leave() {
      if (leaving) return;
      if (ownsPlayback() && !audio.paused) publish('released');
      leaving = true;
      pauseForHandoff();
    },
    resume() {
      leaving = false;
      latest = validPlaybackState(readState()) || latest;
      userPaused = latest?.kind === 'paused';
      restore();
      void start();
    },
  };
}
