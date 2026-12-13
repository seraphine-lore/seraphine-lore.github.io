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
