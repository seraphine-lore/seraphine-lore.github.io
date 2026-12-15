# Site soundtrack

The supplied original recording remains unchanged in this directory as metroid-prime-2-escape.mp3.

- Supplied filename: Metroid Prime 2 Echoes - Escape - Soundtrack (1).mp3
- File size: 7,497,813 bytes
- SHA-256: 93adcd7ae009aed7b61af2a4a1ca225bb02c409f3609fc21526d557b2825b42c
- Measured duration: approximately 175.15 seconds
- Original URL: /audio/metroid-prime-2-escape.mp3

## 15 December 2026 — smaller delivery asset and deferred loading

The build generates a separate 96 kbps stereo MP3 at /audio/metroid-prime-2-escape-96k.mp3 from the original using FFmpeg and ffprobe. Expected size is approximately 2.1 MB. The script checks duration, encoding, size reduction and preservation of the source hash. The original recording and URL remain available. FFmpeg and ffprobe are required for npm run dev and npm run build; the Pages workflow installs FFmpeg if unavailable.

The persistent ESCAPE? widget uses native audio. Both YES and NO activate the same loop. First-time visitors do not receive a media source or request playback until choosing either option. Returning listeners with saved active playback resume when browser autoplay policy permits. Blocked returning playback remains retryable on a genuine interaction. Explicitly paused listeners remain paused until choosing playback.

Playback position, volume and tab ownership retain the existing storage and BroadcastChannel behaviour. No service worker, aggressive HTML caching or custom HTTP cache-header claims are introduced. Browser and GitHub Pages caching remain authoritative.
