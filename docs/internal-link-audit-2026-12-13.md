# Internal linking and orphan-page audit — 13 December 2026

## Findings

| Check | Before | After |
|---|---:|---:|
| Content routes identified | 153 | 153 |
| Reachable content routes | 153 | 153 |
| Orphan pages | 0 | 0 |
| Maximum source-model link depth | 2 | 2 |
| Unresolved literal destination references | 8 | 0 |
| Missing featured-image files | 8 | 8 |
| Named capture files absent from the two legacy manifests | 16 | 16 |

After the correction, the audit checks 2,420 literal and 422 computed destination references, including all 4 configured redirects. Content-route count excludes the 404 page, redirect aliases, JSON/ZIP endpoints, image routes and other machine resources. This is a more precise inventory than the previous projected page count.

## Changes

- Eight stale screenshot references in the Reddit moderation case study replaced with plain capture labels. Original filenames, observations and manifest links remain intact. The original table renderer treats cells as text rather than HTML; the new labels also avoid displaying raw anchor markup.
- The shared FeaturedImage component now displays the existing alternative text and caption when an image is unavailable, rather than silently dropping the figure.
- Added a repeatable source audit (`node scripts/audit-internal-links.mjs`) and three regression tests. The audit generates influencer pages in an isolated temporary directory and models the shared homepage navigation, directory, language destinations and video register. Existing navigation, RED NOTICE and content priorities are unchanged.

## Missing evidence files

The following named captures are recorded in the existing manifests but are not present in the public repository. All retain their original recorded status. No screenshots were reconstructed, altered or substituted.

- `/OSINT/reddit-moderation/skarnermains-product-engineer-skarner-reads-and-loves-dreamsong-2016-i-wish-someone-could-hear-it.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/loreofleague-product-engineer-skarner-reads-and-loves-dreamsong-2016-i-wish-someone-could-hear-it.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/loreofleague-modmail-removed-post-about-lore.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/skarnermains-modmail-censorship.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/loreofleague-modmail-removed-post-about-lore-moderator-response.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/indonesia-holiday-post-removed-wombat-7379-chat.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-2016-post-removed.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-01-engagement-and-modmail.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-02-previous-removal-and-modmail.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-03-wiki-edit-acknowledgement.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-04-discussion-on-lore-and-removals.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-05-community-anti-harassment-message.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-06-artwork-and-initial-response.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-07-artwork-clarification-and-apology.png` — manifest status: `pending`.
- `/OSINT/reddit-moderation/seraphinemains-dreamsong-thread-08-satire-and-shadowban-discussion.png` — manifest status: `pending`.
- `/OSINT/misogyny-player-abuse/as-a-sona-main-i-have-to-stand-with-the-skarners-main-community-to-silence-the-e-thot.png` — manifest status: `pending`.

## Scope

Source-level route and public-file checks, not a rendered browser crawl. Literal references are counted by occurrence, not unique destination. Computed navigation checks include the directory, language links, video register, related-page references and redirect targets. The audit does not validate every fragment, relative link or dynamically assembled expression, test external websites, or measure actual crawler behaviour. Image metadata for absent captures remains in the source so the existing evidence descriptions can be retained; the shared component suppresses the missing image request. The aggregate moderator snapshot without a public filename is intentionally outside the missing-file inventory.
