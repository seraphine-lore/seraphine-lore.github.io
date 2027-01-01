import json
from pathlib import Path
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from sitemaps import generate, xml_urls, ORIGIN, NS, IMAGE_NS


class SitemapTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.dist = Path(self.tmp.name)
        self.pages = {}

    def page(self, route, meta="", canonical=None):
        url = ORIGIN + route
        path = self.dist / route.lstrip("/") / "index.html"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(
            f'<html><head><link rel="canonical" href="{canonical or url}">{meta}</head>'
            '<body><main>Content</main></body></html>', encoding="utf-8")
        self.pages[url] = "test"
        return url

    def fixture(self, legacy):
        (self.dist / "indexnow-manifest.json").write_text(
            json.dumps({"commit": "test", "pages": self.pages}), encoding="utf-8")
        (self.dist / "sitemap-index.xml").write_text(
            f'<sitemapindex xmlns="{NS}"><sitemap><loc>{ORIGIN}/sitemap-0.xml</loc>'
            '</sitemap></sitemapindex>', encoding="utf-8")
        root = ET.Element("urlset", xmlns=NS)
        for url in legacy:
            ET.SubElement(ET.SubElement(root, "url"), "loc").text = url
        (self.dist / "sitemap-0.xml").write_bytes(ET.tostring(root))

    def test_formats_match_and_originals_unchanged(self):
        home = self.page("/")
        translated = self.page("/pt-br/")
        article = self.page("/seraphine-guide/")
        noindex = self.page("/hidden/", '<meta name="robots" content="follow, noindex">')
        googlebot = self.page("/private/", '<meta name="googlebot" content="none">')
        redirect = self.page("/old/", '<meta http-equiv="refresh" content="0;url=/">')
        self.fixture([home, translated, article, noindex, googlebot, redirect, home])
        originals = {name: (self.dist / name).read_bytes()
                     for name in ("sitemap-index.xml", "sitemap-0.xml")}
        expected = sorted([home, translated, article])
        self.assertEqual(generate(self.dist), expected)
        self.assertEqual((self.dist / "sitemap.txt").read_text().splitlines(), expected)
        self.assertEqual(xml_urls(self.dist / "sitemap.xml"), expected)
        for name, content in originals.items():
            self.assertEqual((self.dist / name).read_bytes(), content)

    def test_seraphine_copy_and_index(self):
        self.fixture([self.page("/"), self.page("/pt-br/")])
        generate(self.dist)
        self.assertEqual((self.dist / "sitemap-seraphine.xml").read_bytes(),
                         (self.dist / "sitemap.xml").read_bytes())
        root = ET.parse(self.dist / "sitemap-seraphine-index.xml").getroot()
        self.assertEqual(root.tag, f"{{{NS}}}sitemapindex")
        self.assertEqual(len(root), 1)
        locations = root.findall(f"{{{NS}}}sitemap/{{{NS}}}loc")
        self.assertEqual([loc.text for loc in locations], [ORIGIN + "/sitemap-seraphine.xml"])

    def test_nested_sitemap_matches_canonical_xml(self):
        self.fixture([self.page("/"), self.page("/de-de/")])
        generate(self.dist)
        self.assertEqual((self.dist / "sitemap/sitemap.xml").read_bytes(),
                         (self.dist / "sitemap.xml").read_bytes())

    def test_refuses_nested_overwrite(self):
        self.fixture([self.page("/")])
        nested = self.dist / "sitemap/sitemap.xml"
        nested.parent.mkdir()
        nested.write_bytes(b"existing")
        with self.assertRaisesRegex(ValueError, "Refusing to overwrite"):
            generate(self.dist)
        self.assertEqual(nested.read_bytes(), b"existing")
        self.assertFalse((self.dist / "sitemap.xml").exists())

    def test_refuses_seraphine_overwrite(self):
        self.fixture([self.page("/")])
        for name in ("sitemap-seraphine.xml", "sitemap-seraphine-index.xml"):
            with self.subTest(name=name):
                path = self.dist / name
                path.write_bytes(b"existing")
                with self.assertRaisesRegex(ValueError, "Refusing to overwrite"):
                    generate(self.dist)
                self.assertEqual(path.read_bytes(), b"existing")
                self.assertFalse((self.dist / "sitemap.xml").exists())
                path.unlink()

    def test_rejects_noncanonical_page(self):
        home = self.page("/")
        wrong = self.page("/wrong/", canonical=home)
        self.fixture([home, wrong])
        with self.assertRaisesRegex(ValueError, "canonical does not match"):
            generate(self.dist)

    def test_rejects_offsite_manifest_url(self):
        home = self.page("/")
        self.pages["https://example.org/"] = "test"
        self.fixture([home])
        with self.assertRaisesRegex(ValueError, "Invalid canonical sitemap URL"):
            generate(self.dist)

    def test_image_sitemap_only_includes_embedded_evidence_on_indexable_pages(self):
        asset = self.dist / "OSINT" / "test.webp"
        asset.parent.mkdir()
        asset.write_bytes(b"example")
        home = self.page("/")
        excluded = self.page("/hidden/", '<meta name="robots" content="noindex">')
        self.fixture([home, excluded])
        for file in (self.dist / "index.html", self.dist / "hidden/index.html"):
            file.write_text(file.read_text().replace("Content", (
                '<img src="/OSINT/test.webp" alt="Example">'
                '<img src="/OSINT/test.webp?x=1" alt="Duplicate">'
                '<img src="/OSINT/icon.png" alt="">'
                '<img src="https://example.org/OSINT/offsite.png" alt="External">'
                '<a href="/OSINT/linked.png">Link</a>')))
        generate(self.dist)
        sitemap = self.dist / "sitemap-images.xml"
        self.assertEqual(xml_urls(sitemap), [home])
        locations = ET.parse(sitemap).findall(f".//{{{IMAGE_NS}}}image/{{{IMAGE_NS}}}loc")
        self.assertEqual([loc.text for loc in locations], [ORIGIN + "/OSINT/test.webp"])

    def test_missing_image_fails_build(self):
        home = self.page("/")
        self.fixture([home])
        page = self.dist / "index.html"
        page.write_text(page.read_text().replace("Content", '<img src="/OSINT/missing.webp" alt="Missing">'))
        with self.assertRaisesRegex(ValueError, "Missing evidence image"):
            generate(self.dist)

    def test_refuses_overwrite(self):
        home = self.page("/")
        self.fixture([home])
        (self.dist / "sitemap.xml").write_text("existing content")
        with self.assertRaisesRegex(ValueError, "Refusing to overwrite"):
            generate(self.dist)
        self.assertEqual((self.dist / "sitemap.xml").read_text(), "existing content")


if __name__ == "__main__":
    unittest.main()
