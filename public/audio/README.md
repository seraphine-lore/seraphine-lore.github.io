# Site soundtrack

The supplied recording is stored in this directory as `metroid-prime-2-escape.mp3`.

- Supplied filename: `Metroid Prime 2 Echoes - Escape - Soundtrack (1).mp3`
- File size: 7,497,813 bytes
- SHA-256: `93adcd7ae009aed7b61af2a4a1ca225bb02c409f3609fc21526d557b2825b42c`
- Measured duration: approximately 175.15 seconds
- Destination URL: `/audio/metroid-prime-2-escape.mp3`

`src/components/HomeSoundtrack.astro` provides the floating soundtrack widget in every document layout, including the main investigation, evidence pages and translated guides. It uses the same recording throughout the site.

## Decision — persistent native audio

The website uses the supplied MP3 through native HTML audio controls. No iframe or third-party playback service is required. The separate README soundtrack links are unchanged.

Playback is requested on page load and loops when the browser allows it. Browser autoplay policy remains authoritative: a blocked attempt leaves a clear Play action and retries on a genuine user interaction. The widget has no close or disable control under the current product requirement; pause, seeking, mute and volume remain available. Old saved off preferences and reduced-motion settings no longer suppress audio playback.

Playback position and volume are shared between pages when browser storage is available. Cooperating tabs coordinate ownership so another tab relinquishes playback after the new player starts successfully. A blocked new tab leaves the existing player running. Explicit pause remains respected until the listener chooses to play again.

All website links open in a new tab. Each page renders the widget, and content has clearance beneath it at desktop and mobile sizes. Storage or cross-tab messaging restrictions can limit synchronisation; native playback controls remain available.

The recording adds approximately 7.5 MB to the repository and uses bandwidth during playback. Cultural engagement is a design intention, not a measured result.
