# Dependency and security audit — 13 December 2026

## Scope and results

Reviewed the tracked package manifest, Astro configuration, ignore rules and three GitHub Actions workflows at `c60d41a`. This is a source-level audit, not a complete dependency vulnerability scan.

| Package | Current | Recommended | Reason |
| --- | --- | --- | --- |
| astro | 7.4.13 | 7.4.14 | Maintenance/security patch within the existing minor release. |
| sharp | 0.34.5 | 0.35.6 | Includes fixes for vulnerabilities in bundled image libraries; review compatibility before upgrading. |
| @astrojs/sitemap | 3.7.6 | Retain pending registry audit | No specific upgrade identified in this review. |

Sharp's GitHub-reviewed advisory GHSA-wq5f-xc86-pv6w identifies versions before 0.35.5 as affected. The site's Open Graph generator processes SVG with Sharp. Astro is configured as a static site without a server adapter; server-only advisory conditions should not be equated with confirmed exposure. Sharp 0.35 has breaking changes and requires Node 20.9 or later. Local Node is 22.16.0.

Sources:
- https://patchwire.monowire.dev/packages/astro
- https://github.com/advisories/GHSA-wq5f-xc86-pv6w
- https://sharp.pixelplumbing.com/changelog/v0.35.0/
- https://www.npmjs.com/package/sharp
- https://docs.github.com/en/actions/reference/security/secure-use

## Configuration findings

- The direct dependency versions are exact, but no npm lockfile is tracked; transitive resolution is not reproducible from the manifest alone.
- `npm view astro@7.4.14 version` failed with EAI_AGAIN (registry DNS lookup). No complete npm audit, dependency resolution or install verification was possible. No vulnerability-free claim is made.
- Backup workflow has read-only contents permission; release workflow has contents write permission for releases. Deployment workflow grants Pages and OIDC permissions at workflow scope. Job-specific permissions could reduce build job privileges.
- Workflows refer to actions by version tags rather than immutable commit SHAs. Review verified upstream SHAs or workflow dependency lockfiles for supply-chain hardening.
- Backup workflow validates Git objects and ZIP integrity and avoids embedding credentials. Release checkout explicitly disables credential persistence.
- `.env` is ignored. No tracked `.env`, `.pem` or `.key` paths were identified by filename; this is not a comprehensive secret scan.

## Remediation queue

1. In a registry-enabled environment, resolve Astro 7.4.14 and Sharp 0.35.6 in a separate change, confirm peer dependencies and test PNG generation with the existing SVG inputs. Retain the current sitemap version unless resolution or audit indicates otherwise.
2. Generate and review `package-lock.json`; run `npm audit` and a clean install/build. Review the existing Astro GitHub Action's install behaviour before changing it.
3. Consider immutable action pins and tighter job permissions separately; verify upstream identities and action compatibility.
4. Review full transitive findings and apply only justified updates.

No dependency versions, workflow files or investigation content changed by this audit. The existing CI/CD and scheduled backups remain unchanged. The recommendations are pending compatibility and registry verification.

## Remediation completed — v1.0.0 (13 December 2026)

Validation was performed on the isolated release candidate `8c4814d` in [GitHub Actions run 49098308050](https://github.com/seraphine-lore/seraphine-lore.github.io/actions/runs/49098308050). The original source-level audit above is retained as historical evidence.

| Check | Result |
| --- | --- |
| Astro | 7.4.14 |
| Sharp | 0.35.6 |
| @astrojs/sitemap | 3.7.6 (unchanged) |
| npm lockfile | v3; 321 dependency entries plus root |
| Lockfile SHA-256 | `cff558f9cc92cc5590bdb43db6d022e4b2b9d4339782346f08af82123be7e558` |
| Clean npm ci | Passed |
| Regression tests after generation | 107 passed, 0 failed |
| Production build | Passed; 156 pages |
| Social PNG verification | 125 images, each 1200 × 630 |
| npm audit | 0 critical, 0 high, 4 moderate, 0 low |

The full registry audit is preserved in [npm-audit-2026-12-13.json](npm-audit-2026-12-13.json). Its four moderate package findings are Astro, SVGO, css-select and css-what, arising from three css-what advisories (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff). Resolved versions: SVGO 4.1.0, css-select 6.0.0, css-what 7.0.0. npm proposes Astro 5.15.9 as a breaking major-version downgrade; this was not applied. The remaining remediation is to monitor upstream compatible patches and assess any overrides separately. No zero-vulnerability claim is made. Workflow permission hardening and immutable action pinning remain deferred.

The isolated validation workflow was not added to the main release; existing deployment, release and backup workflows are unchanged.
