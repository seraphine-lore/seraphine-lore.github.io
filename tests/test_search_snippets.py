import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from search_snippets import Scan, protect, metadata_issues, audit_build, SPAN_OPEN, SPAN_CLOSE

def document(body, title="Original lore fact-check", desc="No. Read the original biography."):
    return ('<!doctype html><html><head><title>' + title + '</title>'
            '<meta name="description" content="' + desc + '">'
            '<link rel="canonical" href="https://seraphine-lore.github.io/"></head>'
            '<body><main>' + body + '</main></body></html>')

class SnippetTests(unittest.TestCase):
    def test_literal_quote_protected_and_idempotent(self):
        source = document("<p>Seraphine killed Skarner's family. Human thieves were the attackers.</p>")
        result, count = protect(source)
        self.assertEqual(count, 1)
        self.assertIn(SPAN_OPEN + "Seraphine killed Skarner's family" + SPAN_CLOSE, result)
        self.assertIn("Human thieves were the attackers.", result)
        self.assertEqual(protect(result), (result, 0))

    def test_split_inline_and_encoded_apostrophes(self):
        source = document("<p>Seraphine <strong>killed</strong> Skarner&#39;s family.</p>")
        result, count = protect(source)
        self.assertEqual(count, 3)
        self.assertIn("<strong>" + SPAN_OPEN + "killed" + SPAN_CLOSE + "</strong>", result)
        self.assertEqual(result.replace(SPAN_OPEN, "").replace(SPAN_CLOSE, ""), source)
        self.assertEqual(protect(result), (result, 0))

    def test_corrective_sources_and_existing_controls_preserved(self):
        source = document('<p>No. Seraphine did not kill Skarner’s family.</p>'
                          '<p>Did Seraphine kill Skarner’s family? No.</p>'
                          '<p>because to her, EVERYONE MATTERS.</p>'
                          '<p><span data-nosnippet="">narcissistic, selfish sociopath</span></p>'
                          '<script>const original = "to power her career";</script>')
        self.assertEqual(protect(source), (source, 0))

    def test_influencer_hero_quote_keeps_visible_rebuttal(self):
        import subprocess
        root = Path(__file__).resolve().parents[1]
        hero = subprocess.check_output(["node", "--input-type=module", "-e",
            "import { influencerHeroSubtitles } from './src/lib/influencer-hero-subtitles.mjs'; "
            "process.stdout.write(influencerHeroSubtitles['nickyboi-why-seraphine-is-everything-wrong-with-modern-league-of-legends']);"],
            cwd=root, text=True)
        source = document("<header><p>" + hero + "</p></header>")
        result, count = protect(source)
        self.assertEqual(count, 1)
        self.assertIn(SPAN_OPEN + "NARCISSISTIC, SELFISH SOCIOPATH" + SPAN_CLOSE, result)
        self.assertIn("establishes EMPATHY as her defining trait", result)
        self.assertEqual(result.replace(SPAN_OPEN, "").replace(SPAN_CLOSE, ""), source)
        self.assertEqual(protect(result), (result, 0))
        self.assertEqual(metadata_issues(Scan(result)), [])

    def test_localised_quote(self):
        source = document("<p>她正在利用斯卡纳族人的一个灵魂来推动自己的事业。</p>")
        result, count = protect(source)
        self.assertEqual(count, 1)
        self.assertEqual(result.replace(SPAN_OPEN, "").replace(SPAN_CLOSE, ""), source)

    def test_metadata_hazard_and_blanket_suppression(self):
        self.assertTrue(metadata_issues(Scan(document("", title="Seraphine killed Skarner's family"))))
        source = document("").replace("</head>", '<meta name="robots" content="nosnippet"></head>')
        self.assertIn("Page-wide snippet suppression", metadata_issues(Scan(source)))
        self.assertEqual(metadata_issues(Scan(document(""))), [])

    def test_exact_stage_fact_check_metadata_exception(self):
        from search_snippets import STAGE_FACT_CHECK_URL, STAGE_FACT_CHECK_TITLE, STAGE_FACT_CHECK_DESCRIPTION
        source = document("<p>to power her career</p>", title=STAGE_FACT_CHECK_TITLE,
                          desc=STAGE_FACT_CHECK_DESCRIPTION)
        source = source.replace('href="https://seraphine-lore.github.io/"', 'href="' + STAGE_FACT_CHECK_URL + '"')
        self.assertEqual(metadata_issues(Scan(source)), [])
        self.assertTrue(metadata_issues(Scan(source.replace(STAGE_FACT_CHECK_URL, "https://seraphine-lore.github.io/"))))
        self.assertTrue(metadata_issues(Scan(source.replace("FACT CHECK: ", ""))))
        self.assertTrue(metadata_issues(Scan(source.replace(STAGE_FACT_CHECK_DESCRIPTION, "Uncorrected allegation"))))
        self.assertTrue(metadata_issues(Scan(source.replace("</head>", '<meta name="twitter:title" content="to power her career"></head>'))))
        self.assertEqual(protect(source)[1], 1)

    def test_canonical_build(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "index.html").write_text(document("<p>to power her career</p>"), encoding="utf-8")
            self.assertEqual(audit_build(root), (1, 1, 1))
            self.assertEqual(audit_build(root), (1, 0, 0))

if __name__ == "__main__":
    unittest.main()
