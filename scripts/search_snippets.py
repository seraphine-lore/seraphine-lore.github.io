"""Protect reproduced lore accusations in final static HTML, preserving the visible evidence."""
import argparse
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
import re

ORIGIN = "https://seraphine-lore.github.io"
SPAN_OPEN = '<span data-nosnippet="">'
SPAN_CLOSE = '</span>'
# Narrow, source-backed phrases. Do not suppress whole articles, people, topics or primary sources.
LITERALS = [
    "Seraphine heard their anguish, and instead of helping them, she is using it to unite the people of Zaun and Piltover and to build her own fame and success",
    "her lore is also a bit of a mess accidentally implying that she's abusing the soul of one of skarner's people to power her career which had to be fixed with a hasty retcon",
    "accidentally implying that she's abusing the soul of one of skarner's people to power her career",
    "narcissistic, selfish sociopath",
    "ignorant rather than complicit",
    "to build her own fame and success",
    "to power her career",
    "seraphine's stage is canonically powered by the souls of the innocent",
    "her stage is powered by Brackern souls",
    "when Seraphine killed Skarner's family",
    "Seraphine killed Skarner's family",
    "Seraphine killed the entire Brackern species",
    "Seraphine committed genocide against the Brackern",
    "Seraphine personally extracted the crystal from a living Brackern",
    "Seraphine could simply free the Brackern but chose not to",
    "Seraphine has no concern for Skarner's people",
    "Seraphine personally harvested the Brackern crystals",
    "Seraphine did not care about the Brackern",
    # Exact translated excerpts from the localised TBSkyen investigations.
    "sie beute die Seele eines Angehörigen von Skarners Volk für ihre Karriere aus",
    "elle exploiterait l’âme d’un membre du peuple de Skarner pour sa carrière",
    "자신의 경력을 위해 스카너 동족의 영혼을 착취한다는",
    "wykorzystuje duszę członka ludu Skarnera dla swojej kariery",
    "ela está abusando da alma de um dos membros do povo de Skarner para impulsionar sua carreira",
    "está abusando del alma de uno de los miembros del pueblo de Skarner para impulsar su carrera",
    "Seraphine'in kariyeri için Skarner'ın halkından birinin ruhunu sömürdüğü",
    "cô bóc lột linh hồn của một thành viên tộc Skarner để thúc đẩy sự nghiệp cá nhân",
    "她正在利用斯卡纳族人的一个灵魂来推动自己的事业",
    "她剝削史加納族人靈魂以推動個人事業",
]

def literal_pattern(text):
    return r"\s+".join(re.sub(r"['’]", "['’]", re.escape(word)) for word in text.split())

# Match complete literal phrases, longest first. The English questions and negative answers
# do not match the past-tense affirmative assertions.
RULE = re.compile("|".join(literal_pattern(s) for s in sorted(LITERALS, key=len, reverse=True)), re.I)
VOID = set("area base br col embed hr img input link meta param source track wbr".split())
BLOCK = set("address article aside blockquote br caption dd div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr li main nav ol p section table tbody td th thead tr ul".split())
SKIP = set("head script style textarea pre code svg math template select option noscript".split())
SNIPPET_TAGS = {"span", "div", "section"}

class Scan(HTMLParser):
    """Keep source offsets; never reserialise HTML, attributes, scripts or quotations."""
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.offsets = [0] + [m.end() for m in re.finditer("\n", source)]
        self.stack = []
        self.pieces = []
        self.ranges = []
        self.canonical = None
        self.title = []
        self.metadata = {}
        self.robots = []
        self.existing = 0
        self.refresh = False
        self.feed(source)
        self.close()
        self.flush()

    def source_offset(self):
        line, column = self.getpos()
        return self.offsets[line - 1] + column

    def blocked(self):
        return any(flag for _, flag in self.stack)

    def flush(self):
        if not self.pieces:
            return
        text = "".join(piece[2] for piece in self.pieces)
        matches = list(RULE.finditer(text))
        if matches:
            cursor = 0
            for start, end, decoded in self.pieces:
                limit = cursor + len(decoded)
                for match in matches:
                    lo, hi = max(cursor, match.start()), min(limit, match.end())
                    if lo >= hi:
                        continue
                    if end - start == len(decoded):
                        self.ranges.append((start + lo - cursor, start + hi - cursor))
                    else:  # Entity: preserve its entire original representation.
                        self.ranges.append((start, end))
                cursor = limit
        self.pieces.clear()

    def start(self, tag, attrs, self_closing=False):
        attrs = dict(attrs)
        if tag == "link" and "canonical" in (attrs.get("rel") or "").split():
            self.canonical = attrs.get("href")
        if tag == "meta":
            name = (attrs.get("name") or attrs.get("property") or "").lower()
            value = attrs.get("content") or ""
            if name in {"description", "og:title", "og:description", "twitter:title", "twitter:description"}:
                self.metadata[name] = value
            if name in {"robots", "googlebot"}:
                self.robots.append(value)
            if (attrs.get("http-equiv") or "").lower() == "refresh":
                self.refresh = True
        protected = "data-nosnippet" in attrs and tag in SNIPPET_TAGS
        if protected:
            self.existing += 1
        flag = tag in SKIP or protected
        if tag in BLOCK or tag in VOID or flag:
            self.flush()
        if not self_closing and tag not in VOID:
            self.stack.append((tag, flag))

    def handle_starttag(self, tag, attrs):
        self.start(tag, attrs)

    def handle_startendtag(self, tag, attrs):
        self.start(tag, attrs, True)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                if tag in BLOCK or any(flag for _, flag in self.stack[index:]):
                    self.flush()
                del self.stack[index:]
                return

    def add(self, raw, decoded):
        if any(tag == "head" for tag, _ in self.stack) and any(tag == "title" for tag, _ in self.stack):
            self.title.append(decoded)
        if self.blocked() or not any(tag == "body" for tag, _ in self.stack):
            self.flush()
            return
        start = self.source_offset()
        if self.source[start:start + len(raw)] != raw:
            raise ValueError("HTML parser text offset mismatch")
        if decoded:
            self.pieces.append((start, start + len(raw), decoded))

    def handle_data(self, data):
        self.add(data, data)

    def entity(self, name):
        start = self.source_offset()
        raw = "&" + name
        if self.source[start + len(raw):start + len(raw) + 1] == ";":
            raw += ";"
        self.add(raw, unescape(raw))

    def handle_entityref(self, name):
        self.entity(name)

    def handle_charref(self, name):
        self.entity("#" + name)

    def handle_comment(self, data):
        self.flush()

def protect(source):
    scan = Scan(source)
    merged = []
    for start, end in sorted(scan.ranges):
        if merged and start <= merged[-1][1]:
            merged[-1] = (merged[-1][0], max(end, merged[-1][1]))
        else:
            merged.append((start, end))
    result = source
    for start, end in reversed(merged):
        result = result[:start] + SPAN_OPEN + result[start:end] + SPAN_CLOSE + result[end:]
    return result, len(merged)

# The approved verbatim video title is permitted ONLY on its own fact-check page,
# with the corrective prefix, verdict and description intact. Body protection is unchanged.
STAGE_FACT_CHECK_URL = 'https://seraphine-lore.github.io/tbskyen-seraphines-stage-is-canonically-powered-by-the-souls-of-the-innocent/'
STAGE_FACT_CHECK_TITLE = "Seraphine Lore FACT CHECK: TBSkyen — “seraphine's stage is canonically powered by the souls of the innocent” — EMPATHY & RESCUE CONTEXT OMITTED"
STAGE_FACT_CHECK_DESCRIPTION = "Influencer TBSkyen omitted Riot's Brackern rescue explanation whilst acknowledging empathy, misleading his audience amid harassment of real Seraphine players."

def metadata_issues(scan):
    issues = []
    fields = {"title": "".join(scan.title), **scan.metadata}
    for key in ("title", "description"):
        if not fields.get(key, "").strip():
            issues.append("Missing " + key)
    allow_stage_title = (
        scan.canonical == STAGE_FACT_CHECK_URL
        and fields.get("title") == STAGE_FACT_CHECK_TITLE
        and fields.get("description") == STAGE_FACT_CHECK_DESCRIPTION
        and all(fields.get(key, STAGE_FACT_CHECK_TITLE) == STAGE_FACT_CHECK_TITLE
                for key in ("og:title", "twitter:title"))
        and all(fields.get(key, STAGE_FACT_CHECK_DESCRIPTION) == STAGE_FACT_CHECK_DESCRIPTION
                for key in ("og:description", "twitter:description"))
    )
    for key, value in fields.items():
        if key in {"title", "og:title", "twitter:title"} and allow_stage_title:
            continue
        match = RULE.search(value)
        if match:
            issues.append("Reproduced accusation in " + key + ": " + match.group(0))
    for value in scan.robots:
        if re.search(r"(?:^|[\s,])(?:nosnippet|max-snippet\s*:\s*0)(?:$|[\s,])", value, re.I):
            issues.append("Page-wide snippet suppression")
    return issues

def audit_build(dist):
    checked = changed = inserted = existing = 0
    failures = []
    descriptions = {}
    for file in sorted(dist.rglob("index.html")):
        source = file.read_text(encoding="utf-8")
        original = Scan(source)
        relative = file.parent.relative_to(dist).as_posix()
        expected = ORIGIN + ("/" if relative == "." else "/" + relative + "/")
        if original.canonical != expected or original.refresh:
            continue
        checked += 1
        issues = metadata_issues(original)
        if issues:
            failures.extend(expected + " — " + issue for issue in issues)
        description = original.metadata.get("description", "")
        descriptions.setdefault(description, []).append(expected)
        protected, count = protect(source)
        verified = Scan(protected)
        if verified.ranges:
            failures.append(expected + " — unprotected literal phrase remains")
        existing += original.existing
        if count:
            file.write_text(protected, encoding="utf-8")
            changed += 1
            inserted += count
            print(f"Protected {count} additional excerpt(s): {expected}")
    if not checked:
        failures.append("No canonical HTML pages found")
    duplicates = [urls for value, urls in descriptions.items() if value and len(urls) > 1]
    for urls in duplicates:
        print("Shared meta description:", ", ".join(urls))
    print(f"Snippet audit: {checked} canonical HTML pages checked; {changed} pages updated; "
          f"{inserted} new spans; {existing} pre-existing exclusions; "
          f"{len(duplicates)} shared-description groups; {len(failures)} blocking issues.")
    if failures:
        raise SystemExit("\n".join(failures))
    return checked, changed, inserted

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dist", type=Path)
    audit_build(parser.parse_args().dist)
