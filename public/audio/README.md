# Homepage soundtrack

Upload the supplied recording to this directory as `metroid-prime-2-escape.mp3`.

- Supplied filename: `Metroid Prime 2 Echoes - Escape - Soundtrack (1).mp3`
- File size: 7,497,813 bytes
- SHA-256: `93adcd7ae009aed7b61af2a4a1ca225bb02c409f3609fc21526d557b2825b42c`
- Measured duration: approximately 175.15 seconds
- Destination URL: `/audio/metroid-prime-2-escape.mp3`

`src/components/HomeSoundtrack.astro` renders the player only when this file exists at build time. Until the file is uploaded, no broken player is displayed. Uploading and committing it triggers the normal website build.

## Decision — self-hosted audio replaces the YouTube player

The homepage uses the supplied MP3 through native HTML audio controls. This supersedes the earlier YouTube-embed homepage follow-up: there is no iframe, outbound listening link or third-party player request in the homepage component. The separate README soundtrack links are unchanged.

Playback is requested on homepage load unless the saved off setting or reduced-motion preference prevents it. Browser autoplay policy remains authoritative; a blocked attempt leaves native Play controls available. Pause, seeking and volume controls remain available, with a separate off setting remembered locally when storage is available. Other pages do not restart this component.

Trade-offs: the recording adds approximately 7.5 MB to the repository and may use bandwidth during playback; automatic audio can distract. Visitors can stop or ignore the soundtrack without losing access to the research. Cultural engagement is a design intention, not a measured result.
