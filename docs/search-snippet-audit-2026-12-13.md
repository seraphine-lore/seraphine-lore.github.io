# Search preview integrity — 13 December 2026

## Scope and findings

Source-level review of the 148 Markdown, Astro, TypeScript, JavaScript and JSON files under `src/`, with focused searches for the previously reproduced personal-gain accusation, the recurring hostile characterisation, disputed lore assertions in fact-check tables, and quoted gendered insults. Three original controls were valid spans; the earlier explanatory blockquote example was not the actual implementation.

The revised source contains 76 literal `data-nosnippet` spans (including the original three) and one conditional span in the dynamic table renderer, covering two specific quoted formulations. This is a source count, not a rendered DOM count. Selected declarative claim cells are protected independently of their corrective evidence. The FAQ, search-question headings, title and description metadata, official developer quotations, and legitimate criticism remain available. No blanket snippet exclusion, AI opt-out, or robots policy change is introduced.

All affected article text is preserved; only markup and incidental trailing whitespace changed. The table renderer continues to escape plain text. The original evidence files are unchanged.

## Editorial rule

Target real search questions and controversial topics accurately. Put the evidence-led answer immediately after the question. Keep documented community misogyny, sexual harassment, and other legitimate research topics discoverable. Exclude misleading standalone accusations and hostile quotations from snippets, not the surrounding attribution and rebuttal. Do not present a false assertion as a fact merely to attract clicks.

## Verification

- 107/107 regression tests passed, including four snippet tests.
- 155/155 source content routes reachable; zero unresolved internal destinations.
- Google supports `data-nosnippet` on valid, closed span, div and section elements. The attribute controls previews and is relevant to passage-level grounding controls in Google Search AI features. It is not a universal model-training restriction or a guarantee against third-party repetition.
- This was a targeted source audit, not a semantic certification of every excerpt in every language or a rendered browser/Google recrawl test. Other quotation variants may require review if they appear in future previews.

Official references:
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag#data-nosnippet-attr
- https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- https://developers.google.com/search/docs/appearance/snippet
