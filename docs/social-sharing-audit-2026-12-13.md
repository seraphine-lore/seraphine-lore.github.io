# Open Graph and social sharing audit — 13 December 2026

Baseline: `9d1315f`.

## Findings and changes

| Area | Before | After |
|---|---|---|
| Standalone page cards | Missing research, operation-dreamsong, october-2026-source-provenance and cto-legal-statement | All four registered |
| 404 | References an ungenerated card and uses article type | Existing home card, website type, existing noindex retained |
| Translated article cards | All use home.png | English original-route card, with English-card alternative text |
| Explicit X image and image alt | 1/11 document layouts | 11/11 layouts |
| OG image type, width, height and alt | 1/11 | 11/11 |
| OG locale | 10/11 | 11/11 |
| Title layout | Fixed word-count wrapping, weak long-title protection | Width-aware wrapping, font fitting and XML escaping |
| Card labels | Non-influencer Markdown reports generally labelled FULL INVESTIGATION | Only the main investigation uses this label; ordinary reports use RESEARCH ARTICLE |
| Duplicate or missing card metadata | Not checked explicitly | Registry rejects duplicate slugs and empty required fields |

Retained the 1200 × 630 PNG design, gold-on-dark colours, existing browser/social titles, original evidence and existing CI/CD workflow. The previews remain text-based; no graphic evidence images are included. No account handles or attribution were invented. Translated social titles and descriptions remain localised, while the image text is deliberately English pending a separate translation review.

## Verification

- All 90 Node regression tests passed, including six new social-card tests.
- Ran the existing influencer-page generation script in a temporary copy. Enumerated 123 unique card routes: 6 standalone (including home), 36 dynamic research pages, 81 Markdown pages after generation.
- Rendered all 123 SVG sources using the shared helper and measured every text element against the available 1,048 px width using DejaVu Sans / DejaVu Sans Bold. Zero measured width overflows.
- The Sharp/Astro build and platform-specific crawler rendering were not executed in this environment. The existing build workflow is unchanged. Social platforms may crop or cache previews; actual display is platform-dependent.

Reference: https://ogp.me/ — image URL, MIME type, dimensions and descriptive alternative text.
