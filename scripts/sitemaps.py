"""Publish alternative canonical sitemaps without replacing Astro's XML files."""
import argparse
import json
import re
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
import xml.etree.ElementTree as ET

from indexnow import MANIFEST, ORIGIN, Page, valid_url

NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
TAG = "{" + NS + "}"
IMAGE_NS = "http://www.google.com/schemas/sitemap-image/1.1"
IMAGE_TAG = "{" + IMAGE_NS + "}"
MAX_URLS = 50_000
MAX_BYTES = 50 * 1024 * 1024


class Eligibility(Page):
    def __init__(self):
        super().__init__()
        self.excluded = False
        self.images = set()

    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        if tag == "img":
            image = dict(attrs)
            if image.get("src") and (image.get("alt") or "").strip():
                self.images.add(image["src"])
        if tag != "meta":
            return
        attrs = dict(attrs)
        name = (attrs.get("name") or "").lower()
        directives = re.split(r"[\s,]+", (attrs.get("content") or "").lower())
        if name in ("robots", "googlebot") and {"noindex", "none"}.intersection(directives):
            self.excluded = True
        if (attrs.get("http-equiv") or "").lower() == "refresh":
            self.excluded = True


def evidence_images(dist, page_url, sources, aliases):
    images = set()
    for source in sources:
        image = urlsplit(urljoin(page_url, source))
        if image.scheme + "://" + image.netloc != ORIGIN or not image.path.startswith("/OSINT/"):
            continue
        path = unquote(image.path).removeprefix("/OSINT/")
        if path in aliases:
            raise ValueError(f"Legacy image on {page_url}: {path}")
        file = dist / "OSINT" / path
        if not file.resolve().is_relative_to((dist / "OSINT").resolve()) or not file.is_file():
            raise ValueError(f"Missing evidence image on {page_url}: {path}")
        images.add(ORIGIN + image.path)
    if len(images) > 1000:
        raise ValueError("Too many images on " + page_url)
    return sorted(images)


def canonical_urls(dist, images=None):
    aliases = json.loads(Path(__file__).with_name("osint-image-paths.json").read_text(encoding="utf-8"))
    pages = json.loads((dist / MANIFEST.lstrip("/")).read_text(encoding="utf-8"))["pages"]
    if not isinstance(pages, dict):
        raise ValueError("Expected a canonical page inventory")
    urls = []
    for url in sorted(pages):
        path = urlsplit(url).path
        if (not valid_url(url) or not path.endswith("/") or len(url) >= 2048
                or any(c.isspace() for c in url) or ".." in path.split("/")):
            raise ValueError("Invalid canonical sitemap URL: " + url)
        file = dist / path.lstrip("/") / "index.html"
        if not file.resolve().is_relative_to(dist.resolve()):
            raise ValueError("Page outside build directory: " + url)
        page = Eligibility()
        page.feed(file.read_text(encoding="utf-8"))
        page.close()
        if page.canonical != url:
            raise ValueError("Manifest canonical does not match built HTML: " + url)
        if page.excluded:
            print("Excluded noindex or refresh page:", url)
            continue
        if images is not None:
            locations = evidence_images(dist, url, page.images, aliases)
            if locations:
                images[url] = locations
        urls.append(url)
    if ORIGIN + "/" not in urls:
        raise ValueError("Indexable homepage absent")
    if len(urls) > MAX_URLS:
        raise ValueError("Standalone sitemap requires splitting above 50,000 URLs")
    return urls


def xml_urls(file):
    root = ET.parse(file).getroot()
    if root.tag != TAG + "urlset":
        raise ValueError("Expected sitemap urlset: " + str(file))
    return [node.text for node in root.findall(TAG + "url/" + TAG + "loc")]


def astro_urls(dist):
    root = ET.parse(dist / "sitemap-index.xml").getroot()
    if root.tag != TAG + "sitemapindex":
        raise ValueError("Expected Astro sitemap index")
    urls = []
    for node in root.findall(TAG + "sitemap/" + TAG + "loc"):
        url = node.text or ""
        path = urlsplit(url).path
        if not valid_url(url) or not re.fullmatch(r"/sitemap-\d+\.xml", path):
            raise ValueError("Unexpected Astro sitemap reference: " + url)
        urls.extend(xml_urls(dist / path.lstrip("/")))
    return urls


def generate(dist):
    images = {}
    urls = canonical_urls(dist, images)
    image_path = dist / "sitemap-images.xml"
    legacy = astro_urls(dist)
    alias = dist / "sitemap-seraphine.xml"
    index = dist / "sitemap-seraphine-index.xml"
    nested = dist / "sitemap" / "sitemap.xml"
    text_path = dist / "sitemap.txt"
    xml_path = dist / "sitemap.xml"
    for path in (text_path, xml_path, alias, index, nested, image_path):
        if path.exists():
            raise ValueError("Refusing to overwrite existing " + str(path.relative_to(dist)))
    nested.parent.mkdir(exist_ok=True)
    text_path.write_text("\n".join(urls) + "\n", encoding="utf-8")
    ET.register_namespace("", NS)
    root = ET.Element(TAG + "urlset")
    for url in urls:
        ET.SubElement(ET.SubElement(root, TAG + "url"), TAG + "loc").text = url
    if images:
        ET.register_namespace("image", IMAGE_NS)
        image_root = ET.Element(TAG + "urlset")
        for url, locations in images.items():
            entry = ET.SubElement(image_root, TAG + "url")
            ET.SubElement(entry, TAG + "loc").text = url
            for location in locations:
                image = ET.SubElement(entry, IMAGE_TAG + "image")
                ET.SubElement(image, IMAGE_TAG + "loc").text = location
        image_path.write_bytes(ET.tostring(image_root, encoding="utf-8", xml_declaration=True) + b"\n")
        if image_path.stat().st_size > MAX_BYTES or xml_urls(image_path) != list(images):
            raise ValueError("Invalid evidence image sitemap")
        unique = set().union(*images.values())
        print(f"Image sitemap validated: {len(unique)} images on {len(images)} canonical pages")
    xml_path.write_bytes(ET.tostring(root, encoding="utf-8", xml_declaration=True) + b"\n")
    if any(p.stat().st_size > MAX_BYTES for p in (text_path, xml_path)):
        raise ValueError("Sitemap exceeds 50 MiB")
    if text_path.read_text(encoding="utf-8").splitlines() != urls or xml_urls(xml_path) != urls:
        raise ValueError("Alternative sitemap content mismatch")
    xml_content = xml_path.read_bytes()
    alias.write_bytes(xml_content)
    nested.write_bytes(xml_content)
    index_root = ET.Element(TAG + "sitemapindex")
    child = ET.SubElement(index_root, TAG + "sitemap")
    ET.SubElement(child, TAG + "loc").text = f"{ORIGIN}/{alias.name}"
    index.write_bytes(ET.tostring(index_root, encoding="utf-8", xml_declaration=True) + b"\n")
    print(f"Alternative sitemaps validated: {len(urls)} canonical URLs in sitemap.txt and sitemap.xml")
    missing = set(urls) - set(legacy)
    extras = set(legacy) - set(urls)
    duplicates = len(legacy) - len(set(legacy))
    print(f"Existing Astro sitemap: {len(legacy)} entries; {len(missing)} missing canonical URLs, "
          f"{len(extras)} extra entries, {duplicates} duplicates (original files unchanged)")
    for url in sorted(missing):
        print("Missing from Astro sitemap:", url)
    for url in sorted(extras, key=str):
        print("Extra Astro sitemap entry:", url)
    return urls


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dist", type=Path)
    generate(parser.parse_args().dist)
