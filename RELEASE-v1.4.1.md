# SERAPHINE-LORE v1.4.1 — Site-wide Seraphine Favicon

18 December 2026 (UTC+8)

## Site-wide favicon correction

- Replace the retired blackletter S at `/favicon.svg` with Riot's original Seraphine champion portrait, embedded directly in the SVG.
- Generate the existing 48 px PNG favicon and 80 px WebP wordmark from that same SHA-256-verified portrait, eliminating the normal build-time CDN dependency while preserving existing paths and fallbacks.
- Retain consistent favicon declarations across all eleven document layouts. Add regression coverage for the root SVG and portrait integrity.
- Google controls the timing of search-result favicon refreshes; successful website deployment does not establish that Google's cached icon has already updated.

## Research updates since v1.4.0

- Publish the Ares (@deicideares) public commentary examination, with six transcribed statements, four screenshot exhibits and original Riot source comparisons. Retain the original October source-provenance route and existing 17-video sample.
- Consolidate the main investigation's targeted editorial improvements and the CTO signature correction to RundasRework#117.

## Verified pre-release baseline

[Successful favicon production deployment](https://github.com/seraphine-lore/seraphine-lore.github.io/actions/runs/50095670796) — commit [4764f6f](https://github.com/seraphine-lore/seraphine-lore.github.io/commit/4764f6fd561f1f08abc2c03150dabc3e8eadbe72).

| Validation | Recorded result |
| --- | ---: |
| JavaScript regression tests | 176 passed; 0 failed or skipped |
| Python regression tests | 12 passed |
| Canonical URLs | 232 |
| Missing, extra or duplicate sitemap URLs | 0 |
| Production deployment | Successful |

Package and lockfile versions are synchronised to 1.4.1. The existing workflow requires successful build and deployment of the release commit before publishing the tag.

[Website](https://seraphine-lore.github.io/) · [Complete changelog](https://github.com/seraphine-lore/seraphine-lore.github.io/blob/main/CHANGELOG.md)

TRUTH >>>>>> ENGAGEMENT.
