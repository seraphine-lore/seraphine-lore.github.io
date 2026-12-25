---
layout: ../layouts/ReportLayout.astro
title: "Seraphine ChatGPT AI Accountability — Source Errors, Accessibility and Corrections"
h1: "Seraphine and ChatGPT — AI Accountability"
description: "Two documented ChatGPT failures during the Seraphine investigation: evidence-handling and accessibility failures on 6 December 2026 and a source-provenance correction on 7 December."
---

## ChatGPT’s task failures and source errors

On 6 December, ChatGPT repeatedly acknowledged the supplied evidence without completing the agreed task. On 7 December, it cited a Reddit reproduction of a developer statement ahead of the original.

## 6 December 2026 — evidence handling and accessibility

The existing [AI hallucinations and accountability article](/seraphine-ai-hallucinations/) records the CTO's repeated identification of an academic video screenshot and its 12:29 timestamp. Instead of resolving the requested repository update, ChatGPT reintroduced unrelated SEO work and repeatedly acknowledged the evidence without completing the update.

The existing article preserves this acknowledgement from ChatGPT:

> I repeatedly argued with you unnecessarily, misunderstood the scope of your request, brought unrelated SEO work back into the discussion and repeated explanations instead of completing the requested work.
>
> I also repeatedly acknowledged receiving your evidence without resolving the outstanding repository update. That was poor execution on my part.

| Failure | Corrective standard |
| --- | --- |
| Scope drift | Complete the identified task before proposing unrelated work. |
| Repeated acknowledgement without execution | Distinguish receipt, examination, modification, verification and publication. |
| Unnecessary repeated exchanges | Retain the supplied instructions and avoid requiring repetition. |
| Unresolved technical work | State precisely what has been completed and what remains. |

Repeatedly communicating the same instruction created an accessibility burden.

## 7 December 2026 — secondary sources and original statements

The [existing account](/seraphine-ai-hallucinations/) also records that ChatGPT used a Reddit thread reproducing a developer statement while assisting with the CTO's deduction about Riot's response to the controversy. The CTO challenged that choice. The resulting [Git commit, 1b3b3ac](https://github.com/seraphine-lore/seraphine-lore.github.io/commit/1b3b3ac7f602cc58e070bc927922761003170daa), contains the revised passage and three direct sources.

| Before — recorded workflow | After — verified committed text |
| --- | --- |
| Reddit reproduction cited for a developer statement. | [Marc Merrill's original statement, 28 October 2020](https://x.com/MarcMerrill/status/1321595282878996482). |
| The investigation required original context for Riot's response. | [Champion Insights, 12 October 2020](https://www.leagueoflegends.com/en-us/news/dev/champion-insights-seraphine/), covering empathy and the Brackern SONG. |
| Commercial outcomes needed a direct source. | [Bethany Higa's own campaign portfolio](https://www.bethanyhiga.com/portfolio/seradotwav), with the author's reported campaign results. |

The deduction identifies the commercial-incentive argument as an inference. Reddit documents [misogyny](/seraphine-misogyny/) and [player harassment](/seraphine-player-harassment/). The original developer statements are linked above.

**A website investigating secondary-source amplification should not repeat the same sourcing mistake in its own research.**

## Evidence register

| Date | Record | Evidence scope |
| --- | --- | --- |
| 6 December 2026 | [Existing accountability article](/seraphine-ai-hallucinations/) | Published account and transcribed assistant acknowledgement. |
| 7 December 2026 | [Existing accountability article](/seraphine-ai-hallucinations/) | Account of the Reddit sourcing error and subsequent correction. |
| 7 December 2026 | [Git commit 1b3b3ac](https://github.com/seraphine-lore/seraphine-lore.github.io/commit/1b3b3ac7f602cc58e070bc927922761003170daa) | The corrected committed text and its direct source links; commit object checked in the local archive. |

Original full ChatGPT transcripts, dedicated screenshots and model identifiers for these two exchanges are not present in the repository evidence set used for this article. The recorded acknowledgement is not a provider investigation outcome. The commit documents the correction, not the full preceding conversation. Neither case establishes a change to OpenAI's training data or a permanent model-wide correction.

## Accountability across AI providers

- [Claude](/seraphine-claude/): archived acknowledgements of incorrect lore attribution and secondary framing.
- [Gemini](/seraphine-gemini/): archived answers, corrections and feedback acknowledgement.
- [ChatGPT](/seraphine-chatgpt/): evidence handling, accessibility and source-provenance accountability.

## Acceptance criteria

Use the [investigation methodology](/investigation-methodology/) for source selection, the [corrections register](/seraphine-corrections/) for dated outcomes, and the [fact-check hub](/seraphine-fact-check/) for the original lore comparisons. Correct specific errors, preserve existing evidence and do not mistake an assistant acknowledgement for completed technical work.

[Compare ChatGPT, Claude and Gemini — documented failures and corrections](/seraphine-ai-comparison/).
