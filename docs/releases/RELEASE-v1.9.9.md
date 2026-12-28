# SERAPHINE LORE v1.9.9 — Homepage performance and original lore evidence

## Homepage performance

- Inline homepage CSS, the minified soundtrack controller and the 80×80 Seraphine portrait. The portrait keeps all 2,146 bytes of the original WebP. Other pages still use the shared files.
- Set static link targets during the build. Search results and language suggestions still respond to changes in the browser.
- Defer rendering offscreen research cards, remove the blur from the hero background and use ResizeObserver to update the space reserved for the soundtrack controls.

## Analytics

- Track search outcomes, biography revisions, evidence filters and language selections. Mixpanel Session Replay is set to 100% of eligible sessions with text and input masking.
- Verify the Google Analytics, Microsoft Clarity and Mixpanel scripts against their SHA-256 checksums during the production build. A missing, changed, duplicated or reordered script stops publication.

## Research and evidence

- Read [Seraphine’s and Skarner’s biographies side by side](https://seraphine-lore.github.io/seraphine-skarner-champion-biography/) and trace the [original lore and all six biography revisions](https://seraphine-lore.github.io/seraphine-lore/).
- Show what [Google’s AI Overview](https://seraphine-lore.github.io/seraphine-gemini/) omitted about how Seraphine helped the Brackern by singing their elegy to spread awareness. Compare [Necrit’s account at 02:14–02:42](https://seraphine-lore.github.io/necrit-they-changed-seraphines-lore-is-it-better/) with the [four of six biography revisions he omitted](https://seraphine-lore.github.io/seraphine-lore-changes/).
- Examine [six TBSkyen TikTok posts and 13 screenshots](https://seraphine-lore.github.io/tbskyen-tiktok/), [the Patreon correspondence](https://seraphine-lore.github.io/seraphine-tbskyen/) and [DeicideAres’s original lore claim](https://seraphine-lore.github.io/seraphine-deicideares/) against Riot’s published sources.
- Archive the [two thank-you notifications](https://github.com/seraphine-lore/seraphine-lore.github.io/tree/v1.9.9/public/OSINT/Wikipedia/2026-12-24-seraphine-edit-thanks) from Wikipedia editors for my corrections on 24 December.
- Consolidate the [player abuse and misogyny evidence](https://seraphine-lore.github.io/seraphine-player-abuse/).

[Full changelog](https://github.com/seraphine-lore/seraphine-lore.github.io/blob/v1.9.9/CHANGELOG.md) · [Changes since v1.9.8](https://github.com/seraphine-lore/seraphine-lore.github.io/compare/v1.9.8...v1.9.9)
