# Structured data audit — 13 December 2026

Scope: local-only technical SEO, following content phases P1–P6 at 048d2ed. No publication, Search Console submission or remote changes.

| Finding | Before | Local correction |
| --- | --- | --- |
| Document layouts | 1/11 emitted JSON-LD | 11/11 wired to shared generator, all ten translated layouts included |
| Site identity | English-only language field | Common WebSite and Organization IDs, all 11 supported languages |
| Page and article entities | Article referenced a WebPage without an explicit linked node | Explicit WebPage and Article nodes, reciprocal mainEntity/mainEntityOfPage references |
| Collections | Article-shaped CollectionPage | CollectionPage as the page entity; sources and press classified as collections |
| Breadcrumbs | Generic Full investigation label across ReportLayout pages | Actual article H1/title, except the main investigation; same data used for visible and JSON-LD breadcrumbs |
| Citation | Not emitted | 35 dynamic research articles pass existing visible references; de-duplicated HTTP(S) links |
| Article image | Generic title-card OG image | Only a supplied featured image that exists in public/; otherwise omitted. Social OG metadata left unchanged |
| FAQ and legal statement | Default Article type | WebPage; no special rich-result claim |
| 404 | Article markup on noindex error page | JSON-LD omitted |
| Publication dates and author | No reliable, consistent visible byline/date metadata | Not invented; editorial metadata enrichment remains optional |

Google Search Central guidance checked: [Introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data), [Article](https://developers.google.com/search/docs/appearance/structured-data/article), [Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [General guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [Supported features](https://developers.google.com/search/docs/appearance/structured-data/search-gallery).

The changes describe existing content and links; they do not assert Google endorsement, ranking improvements, rich-result eligibility or improved AI citation rates. No ClaimReview or unsupported FAQ rich-result promise. Markdown article source links remain visible in their content; automatic Markdown citation extraction is not implemented. Translated pages do not gain invented breadcrumb trails. No author, date, or image metadata inferred from a local commit timestamp or generic card.

## Verification

- Existing 62 regression tests plus 8 new structured-data tests: 70 total.
- Tests execute the real shared graph generator, checking IDs, page types, 404 handling, citations, images, languages, serialisation and layout integration. Layout integration checks inspect source, not rendered HTML.
- Local Node v22.16.0. Astro dependencies unavailable; offline npm installation failed with ENOTCACHED for @astrojs/sitemap. Rendered HTML, full build, generated social images, Google Rich Results Test and live Search Console verification remain outstanding.
- Follow-up: after dependencies are available, run `npm run build`, parse JSON-LD in built HTML, verify canonical and breadcrumbs and representative image URLs, and test representative deployed URLs after explicit release approval.
