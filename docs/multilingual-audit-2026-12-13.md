# Multilingual consistency audit — 13 December 2026

## Findings and corrections

- The ten translated reading guides previously retained older research lists; the English homepage alone exposed the six curated categories. All eleven homepages now share the same component, order and 27 destinations. Each translated guide has six localised category headings and 27 localised article labels, with English destination language explicitly indicated. Existing translated content and archival links remain intact.
- English document metadata previously omitted hreflang declarations; translated layouts omitted the English original. All eleven layouts now use one helper providing the eleven mapped language destinations plus `x-default` (English). The three mapped clusters are the homepage/reading guides, TBSkyen report/translated summaries and six biography revisions. Untranslated articles do not advertise non-existent translations. Canonical links remain self-referencing.
- The RED NOTICE stays first in each layout. Shared accessibility, structured data and social metadata remain unchanged apart from the alternate-language links.

## Validation and scope

94 regression tests passed, including four new multilingual tests. All 30 mapped translated page files exist; category selection and link labels checked for each language. This is a source-level audit and a translation of navigation labels, not a full translation of the 59 new articles. Existing translated prose, original quotations, the English notice and social-card artwork have not been translated anew. New labels have not undergone independent native-speaker review. No CI/CD configuration changed.
