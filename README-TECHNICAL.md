# SERAPHINE LORE — TECHNICAL DOCUMENTATION

[Main investigation](README.md) · [Changelog](CHANGELOG.md)

## Product Delivery Framework


| Work item type | Definition | Project example |
| --- | --- | --- |
| Initiative | Overarching project objective | HUNTtheTRUTH: investigate and publish the historical source record and its propagation |
| Epic | Major body of work | Influencer cross-examination; technical SEO; information provenance |
| Spike | Time-bounded research | Historical source chronology; search/AI retrieval behaviour; sitemap-processing diagnosis |
| Story | User-facing outcome with acceptance criteria | As a reader, I can filter the evidence matrix by influencer and finding and reach the individual audit |
| Task | Defined unit of work | Add a primary-source pillar, register a video, or implement a research route |
| Subtask | Part of a parent task | Add the page data, internal links, and corresponding navigation |
| Bug / defect | Reproducible fault | Broken evidence anchor, incorrect canonical URL, misleading version attribution |
| Acceptance criteria | Testable requirements | Each of the 18 video routes has eight classifications and a direct evidence link |
| Definition of Done (DoD) | Shared completion criteria | Evidence reviewed, implementation checked, navigation consistent, documentation updated |
| Technical debt | Deferred engineering work increasing maintenance cost or risk | Repeated evidence markup or manual metadata duplication |
| Regression | Failure of previously working functionality | Existing video routes or report navigation failing after a shared layout update |

### SDLC and the original IP

| Product-engineering concept | Investigation application |
| --- | --- |
| Requirements / intended outcome | Empathy, cooperation and the narrative role documented by Riot's developers |
| Design | Character concept, narrative direction, gameplay rationale and official developer explanations |
| Implementation | Published biography, in-game dialogue, voice delivery, gameplay and short story |
| Quality assurance | Comparing implementation against intended characterisation and identifying inconsistencies |
| Defect remediation | October biography revisions and separate removal of disputed dialogue |
| Product feedback | Distinguishing documented defects and valid creative criticism from inaccurate factual claims |
| Change in scope / requirements | Later replacement of the original Skarner and Brackern narrative foundations |

### ODP — persistent header navigation versus a hamburger menu

| Option | Benefits | Trade-offs |
| --- | --- | --- |
| Hamburger menu | Compact header; more space for content | Research destinations require an extra interaction. |
| Visible, responsive navigation (selected) | Direct access to evidence | Taller header on narrow screens. |

**Decision:** Prioritise visible navigation over a hamburger menu. Keep the primary navigation, GitHub repository, 2XKO comparison and horror artwork engagement links visible in the header and footer. `ResearchQuickLinks.astro` provides responsive navigation across all eleven language layouts.

**Acceptance criteria:** Links remain directly accessible without opening a menu, wrap without horizontal overflow, and support keyboard navigation.

## Acceptance Criteria

**Primary Acceptance Criterion (UX):** After reading the README and homepage, does the problem statement make sense, even without prior knowledge of League of Legends?

| Acceptance criterion | Verification |
| --- | --- |
| P0 — problem statement and evidence discoverability | Reader can explain the problem and reach the primary sources without prior League knowledge; qualitative feedback outstanding. |
| Evidence coverage | 18 video examinations × eight historical pillars = 144 classifications, with source dates, timecodes and individual evidence links. |
| Source integrity | Historical versions, citations, original evidence files and SHA-256 provenance remain accessible. |
| Navigation and accessibility | Shared navigation remains directly accessible across all eleven layouts; optional MGS2 context is keyboard-accessible and requires no interaction to reach research. |
| Engineering quality | Locked dependencies, regression tests, production build and sitemap validation pass before release publication. |
| Editorial quality | Accurate facts, original testimony, verbatim quotations, deliberate emphasis and consistent terminology. |

## Definition of Done

- **Research:** source URL, accurate quotation, publication date and relevant timecode; historical versions identified.
- **Engineering:** reusable evidence data, consistent navigation, working routes and build.
- **Quality:** acceptance criteria and affected functionality checked.
- **Publication:** source references, evidence images and changelog up to date.

## Technical Architecture

### Website architecture

The website uses Astro, TypeScript and Markdown, with GitHub Actions publishing to GitHub Pages.

| Component | Responsibility |
| --- | --- |
| `src/pages/seraphine-lore-misinformation-investigation.md` | Central investigation and timestamped evidence sections |
| `src/data/research.ts` | Dedicated research articles and structured source comparisons |
| `src/data/videos.json` | Centralised video titles, dates, routes, engagement figures and source-section references |
| `scripts/generate-influencer-pages.mjs` | Generates individual video articles, the YouTube evidence index and consolidated influencer articles |
| `src/components/DreamsongEvidence.astro` | Shared eight-pillar historical evidence, using the existing research data |
| `src/components/BiographyRevisionViewer.astro` | Interactive six-change word-level comparison and influencer coverage |
| `src/components/SourceProvenance.astro` | Reusable primary-source cards and stable source anchors |
| `src/data/provenance.ts` | Central source provenance registry |
| `src/components/InfluencerEvidenceMatrix.astro` | Interactive video-by-evidence comparison with influencer and finding filters |
| `src/pages/[slug].astro` | Static generation of structured research articles, including existing video pages |
| `public/robots.txt` | Crawler access and canonical sitemap discovery |
| `src/layouts/` | Shared research layouts, navigation, breadcrumbs and structured data |
| `src/pages/og/[slug].png.ts` | Individual social preview images |
| `scripts/optimise-homepage.mjs` | Inline homepage CSS, the soundtrack controller and the header portrait, resolve static link targets and verify analytics script integrity |
| `scripts/prepare-performance-assets.mjs` | Source integrity checks and Sharp portrait/favicon generation |
| `src/lib/performance-assets.mjs` | Shared delivery-asset resolution with original-source fallbacks |
| `src/lib/image-dimensions.mjs` | Build-time intrinsic image metadata for responsive evidence images |
| `scripts/sitemaps.py` | Alternative XML and plain-text canonical sitemaps and validation |
| `src/pages/achievements.astro` | Dated engineering and research milestone index |
| `astro.config.mjs` | Site configuration, external reusable stylesheets, sitemap integration and legacy redirects |

Individual video URLs use the influencer name and descriptive video title in kebab-case. The YouTube evidence index serves as the logical parent of every video examination. Existing dedicated research pages retain their established routes.

The site uses canonical URLs, XML sitemaps, Article and CollectionPage structured data, breadcrumb navigation, Open Graph metadata and individual social previews to improve discovery of the evidence and its primary-source context.

### Website-wide evidence search

Local evidence search covers research sections, video examinations, the Markdown report, biography revisions and primary-source cards. Astro generates a JSON index with ranked results, excerpts and direct evidence links. No external search service or runtime dependency. Tests: `node --test tests/research-search.test.mjs`.

### Shareable evidence findings

Stable evidence links, including legacy numbered anchors, are preserved across section reordering.

### Development

Requires Node.js 24 (the CI version), npm and FFmpeg/ffprobe on PATH. Use the locked dependencies for reproducible installation.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

The development and build commands generate the video and creator pages, prepare optimised media assets, then invoke Astro. The original evidence files are preserved. The production workflow installs FFmpeg if needed, runs the JavaScript and Python tests, validates canonical sitemaps and publishes the static site to the organisation's GitHub Pages root.

```bash
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -p 'test_*.py'
```

- Repository: `seraphine-lore/seraphine-lore.github.io`
- Website: https://seraphine-lore.github.io/
- Change history: [CHANGELOG.md](CHANGELOG.md)

### Backups and tagged releases

**Backlog — off-site backup:** Extend the existing daily verified Git mirror backup to Google Drive, retaining the ZIP and SHA-256 checksum in a private folder. Separate GitHub Actions OAuth configuration and encrypted credentials required; implementation deferred.

- [Repository ZIP backup](https://github.com/seraphine-lore/seraphine-lore.github.io/actions/workflows/backup.yml) is scheduled daily at 04:00 UTC. It can also be run manually. Each successful run uploads a verified full Git mirror ZIP and its SHA-256 checksum as a workflow artifact, with a requested 90-day retention period (subject to repository and organisation policies).
- Increment the matching stable version in `package.json` and `package-lock.json`, and provide `docs/releases/RELEASE-vX.Y.Z.md` for subsequent releases. The automatic release job runs only after the matching commit passes the build and Pages deployment. Existing release tags are preserved for ordinary releases; the explicitly authorised v1.4.2 licensing refresh is a one-time exception, gated by successful deployment and the original release revision. [Download released source ZIPs](https://github.com/seraphine-lore/seraphine-lore.github.io/releases).
- The daily backup workflow remains independent of Pages deployment. The manual tagged-release workflow checks successful deployment of the exact commit before publishing.

### Technical references

- [Astro — GitHub Pages deployment](https://docs.astro.build/en/guides/deploy/github/)
- [Astro — sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [GitHub Pages — publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Release and Engineering Metrics

**[PageSpeed Insights: 100/100 across all four categories — Performance, Accessibility, Best Practices and SEO](https://pagespeed.web.dev/analysis/https-seraphine-lore-github-io/wy7gw1w2935tgs6krhzje4?form_factor=desktop).**

| Milestone | Date |
| --- | --- |
| Repository initialisation | 25 November 2026 |
| BETA — first recorded Google indexing (11 pages) | 28 November 2026 |
| [v1.0.0 — official public release](https://github.com/seraphine-lore/seraphine-lore.github.io/releases/tag/v1.0.0) | 13 December 2026 |
| v1.1.0 and v1.1.1 | 14 December 2026 |
| v1.2.0 — Information Integrity, Search Discoverability & Engineering Excellence | 15 December 2026 |
| v1.3.0 — Evidence & Accountability | 16 December 2026 |
| v1.4.0 — Search Integrity & Influencer Evidence | 16 December 2026 |
| v1.4.1 — Site-wide Seraphine Favicon | 18 December 2026 (UTC+8) |
| v1.4.2 — SEO, PageSpeed & Open Source | 18 December 2026 (UTC+8) |
| v1.5.0 — Data-driven product documentation & recommended background context | 18 December 2026 (UTC+8) |
| v1.5.2 — TBSkyen search rankings, original lore context and new Instagram evidence | 18 December 2026 (UTC+8) |
| v1.6.0 — Influencer accountability and player safeguarding | 18 December 2026 (UTC+8) |
| v1.7.0 — Creator research profiles and favicon fidelity | 18 December 2026 (UTC+8) |
| v1.7.1 — Narrative context and build history | 19 December 2026 (UTC+8) |
| v1.8.0 — Source-version milestone: SEXUAL HARASSMENT, creator navigation and DreamSONG | 19 December 2026 (UTC+8) |
| v1.9.0 — Seraphine Discovery, Gameplay & Skin Collection | 20 December 2026 (UTC+8) |
| v1.9.1 — Technical SEO context and mobile search polish | 20 December 2026 (UTC+8) |
| v1.9.5 — Website analytics and evidence updates | 20 December 2026 (UTC+8) |
| v1.9.6 — Mixpanel EU Research Engagement | 20 December 2026 (UTC+8) |
| v1.9.8 — Mixpanel Click Autocapture | 20 December 2026 (UTC+8) |
| [v1.9.9 — Homepage performance and original lore evidence](docs/releases/RELEASE-v1.9.9.md) | 28 December 2026 (UTC) |

| Engineering achievement | Recorded result |
| --- | ---: |
| Canonical URLs in validated 20 December pre-v1.9.0 build | 264; 15 further skin routes authored for v1.9.0 |
| JavaScript regression tests — validated 20 December pre-v1.9.0 build | 205 passed |
| Python regression tests — previous result | 12 passed |
| v1.9.9 regression tests | 267 JavaScript and 16 Python tests passed |
| v1.9.9 internal link audit | 291 of 291 content routes reachable, 0 unresolved links |
| Sitemap consistency | 0 missing canonical URLs; 0 duplicates |
| Mobile Lighthouse — 15 December 2026 | 100 / 100 / 100 / 100 |
| [Mobile Lighthouse retest — 18 December 2026](https://seraphine-lore.github.io/achievement-lighthouse-2026-12-15/#2026-12-18-mobile-retest) | 100 / 100 / 100 / 100; 2/2 agentic browsing |
| Latest desktop PageSpeed Insights | 100 / 100 / 100 / 100 |
| Mobile agentic browsing | 2/2 applicable audits passed |
| Original desktop audit | FCP/LCP 0.3 s; TBT 0 ms; CLS 0 |
| Champion portrait delivery asset | 27,763 → 2,146 bytes (92.3% smaller) |
| Lighthouse — estimated cache savings | 6,753 KiB → 16 KiB (99.76% reduction) |

[Engineering achievements](https://seraphine-lore.github.io/achievements/) · [Lighthouse screenshot archive](https://seraphine-lore.github.io/achievement-lighthouse-2026-12-15/) · [Validated pre-v1.4.0 SEO production build](https://github.com/seraphine-lore/seraphine-lore.github.io/actions/runs/49767356667) · [Validated pre-v1.4.1 favicon production build](https://github.com/seraphine-lore/seraphine-lore.github.io/actions/runs/50095670796).

[Mobile PageSpeed Insights — 100/100 across all four categories](https://pagespeed.web.dev/analysis/https-seraphine-lore-github-io/6qex8xpkvcnj5ojtd5qxlr?form_factor=mobile) · [Validated 18 December build, release and backup](https://github.com/seraphine-lore/seraphine-lore.github.io/actions/runs/50216681533).
