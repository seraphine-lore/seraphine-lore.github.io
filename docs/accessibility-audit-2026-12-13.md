# Accessibility QA — 13 December 2026

Scope: source-level audit of shared document layouts, primary navigation, language selector, search, report contents and soundtrack controls. Reference: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), especially 2.4.1 Bypass Blocks, 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured and 2.5.8 Target Size (Minimum). The 44px target is a design preference beyond the 24px AA minimum (subject to exceptions), not a claim of compliance.

| Finding | Correction |
|---|---|
| Skip navigation relied on JavaScript; fallback opened a new tab | Native same-page skip link before the header in all 11 document layouts, focusable main landmark retained |
| Primary nav targets were 24px high; language selector 40px | 44px minimum heights on primary links, language controls, search controls, report contents and soundtrack button |
| Search label was visually hidden | Persistent visible label, short-query feedback and full research directory link without JavaScript |
| Focus visibility on scrollable tables and main content | Explicit outlines; underline on focused primary/footer navigation |
| Long navigation text could overflow | Wrapping and compact mobile gaps |
| Soundtrack message had a delayed reveal | Immediate reveal for reduced-motion preference only; default playback and reveal retained |

The project RED NOTICE stays first visually. All featured research links, homepage categories and FAQ answers remain visible. No evidence or article text changed. Existing audio playback, source links and language choices retained. Shared search remains in English and is explicitly marked as such.

Verification: six new source regression tests; 84 total tests passed. Browser keyboard traversal, screen-reader operation, zoom/reflow at 320 CSS pixels, contrast over gradients, focus obstruction and actual touch target geometry still require rendered manual checks. No WCAG conformance claim is made.
