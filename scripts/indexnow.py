"""Notify IndexNow about added, changed or removed canonical research pages."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import time
from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

HOST = "seraphine-lore.github.io"
ORIGIN = "https://" + HOST
KEY = "d2ee5b8eb6b2e5c0b8f4e4262ee59475"
MANIFEST = "/indexnow-manifest.json"
ENDPOINT = "https://api.indexnow.org/indexnow"


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.canonical = None
        self.in_main = False
        self.in_title = False
        self.ignored = 0
        self.content = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and "canonical" in attrs.get("rel", "").split():
            self.canonical = attrs.get("href")
        if tag == "meta" and attrs.get("name") == "description":
            self.content.append(attrs.get("content", ""))
        if tag == "title":
            self.in_title = True
        if tag == "main":
            self.in_main = True
        if self.in_main and tag in ("script", "style"):
            self.ignored += 1
        if self.in_main and not self.ignored:
            self.content.append(tag)
            for attr in ("href", "src", "alt"):
                if attr in attrs:
                    self.content.append(attrs[attr] or "")

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "main":
            self.in_main = False
        if tag in ("script", "style") and self.ignored:
            self.ignored -= 1

    def handle_data(self, data):
        if (self.in_main or self.in_title) and not self.ignored:
            text = " ".join(data.split())
            if text:
                self.content.append(text)


def valid_url(url):
    parsed = urlsplit(url)
    return (parsed.scheme == "https" and parsed.netloc == HOST
            and not parsed.fragment and not parsed.query)


def build_manifest(dist):
    pages = {}
    for file in sorted(dist.rglob("index.html")):
        relative = file.parent.relative_to(dist).as_posix()
        expected = ORIGIN + ("/" if relative == "." else "/" + relative + "/")
        page = Page()
        page.feed(file.read_text(encoding="utf-8"))
        if page.canonical == expected:
            encoded = json.dumps(page.content, ensure_ascii=False).encode("utf-8")
            pages[expected] = hashlib.sha256(encoded).hexdigest()
    if ORIGIN + "/" not in pages:
        raise RuntimeError("Canonical homepage absent from generated manifest")
    (dist / MANIFEST.lstrip("/")).write_text(
        json.dumps({"commit": os.environ["GITHUB_SHA"], "pages": pages},
                   sort_keys=True) + "\n", encoding="utf-8")
    print(f"Recorded {len(pages)} canonical content fingerprints")


def fetch(path):
    request = Request(ORIGIN + path, headers={
        "Cache-Control": "no-cache", "User-Agent": "SeraphineLore-IndexNow/1.0"})
    with urlopen(request, timeout=20) as response:
        return response.read()


def read_manifest(path=MANIFEST):
    data = json.loads(fetch(path))
    pages = data["pages"]
    if not isinstance(pages, dict) or ORIGIN + "/" not in pages:
        raise ValueError("Invalid canonical page manifest")
    if any(not valid_url(url) for url in pages):
        raise ValueError("Unexpected URL in page manifest")
    return data


def snapshot(file):
    try:
        data = read_manifest()
    except HTTPError as exc:
        if exc.code != 404:
            raise
        data = {"commit": None, "pages": {}}
    file.write_text(json.dumps(data), encoding="utf-8")


def changed_urls(before, after):
    return sorted(url for url in before.keys() | after.keys()
                  if before.get(url) != after.get(url))


def submit(file, extra):
    before = json.loads(file.read_text(encoding="utf-8"))["pages"]
    commit = os.environ["GITHUB_SHA"]
    for attempt in range(6):
        try:
            current = read_manifest(MANIFEST + "?commit=" + commit)
            if current["commit"] == commit:
                break
        except (HTTPError, URLError, ValueError, TimeoutError):
            if attempt == 5:
                raise
        if attempt == 5:
            raise RuntimeError("Published manifest does not match deployed commit")
        time.sleep(10)
    urls = sorted(set(changed_urls(before, current["pages"])) | set(extra.split()))
    if any(not valid_url(url) for url in urls):
        raise ValueError("IndexNow only accepts this site's canonical URLs")
    if not urls:
        print("No changed canonical content; skipping IndexNow")
        return
    if fetch("/" + KEY + ".txt").decode("utf-8").strip() != KEY:
        raise RuntimeError("IndexNow key file does not match")
    for start in range(0, len(urls), 10000):
        batch = urls[start:start + 10000]
        request = Request(ENDPOINT, data=json.dumps({
            "host": HOST, "key": KEY, "keyLocation": ORIGIN + "/" + KEY + ".txt",
            "urlList": batch}).encode("utf-8"),
            headers={"Content-Type": "application/json; charset=utf-8"}, method="POST")
        with urlopen(request, timeout=30) as response:
            if response.status not in (200, 202):
                raise RuntimeError(f"Unexpected IndexNow response: {response.status}")
            print(f"IndexNow HTTP {response.status}: {len(batch)} URLs")
            for url in batch:
                print(url)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("manifest", "snapshot", "submit"))
    parser.add_argument("path", type=Path)
    parser.add_argument("--extra", default="")
    args = parser.parse_args()
    if args.command == "manifest":
        build_manifest(args.path)
    elif args.command == "snapshot":
        snapshot(args.path)
    else:
        submit(args.path, args.extra)
