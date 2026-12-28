#!/usr/bin/env python3
"""Check local HTML links, anchors, assets, and CSS url() targets for the static site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ERRORS = []

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.targets = set()
        self.references = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.targets.add(attrs["id"])
        if tag.lower() == "a" and attrs.get("name"):
            self.targets.add(attrs["name"])
        for key in ("href", "src", "poster"):
            value = attrs.get(key)
            if value:
                self.references.append((value.strip(), key))

def resolve(source: Path, raw: str):
    parsed = urlsplit(raw)
    if parsed.scheme or parsed.netloc or raw.startswith(("data:", "mailto:", "tel:", "javascript:")):
        return None, parsed.fragment
    path = unquote(parsed.path)
    if not path:
        return source, unquote(parsed.fragment)
    if path.startswith("/"):
        target = ROOT / path.lstrip("/")
    else:
        target = source.parent / path
    target = target.resolve()
    try:
        target.relative_to(ROOT.resolve())
    except ValueError:
        return None, unquote(parsed.fragment)
    if target.is_dir():
        target = target / "index.html"
    return target, unquote(parsed.fragment)

def check_reference(source: Path, raw: str, kind: str, page_targets=None):
    target, fragment = resolve(source, raw)
    if target is None:
        return
    if not target.exists() or not target.is_file():
        ERRORS.append(f"{source.relative_to(ROOT)}: missing {kind} target '{raw}'")
        return
    if fragment and target.suffix.lower() in (".html", ".htm"):
        if target == source and page_targets is not None:
            targets = page_targets
        else:
            targets = parse_page(target)[0]
        if fragment not in targets:
            ERRORS.append(f"{source.relative_to(ROOT)}: missing anchor '#{fragment}' in '{target.relative_to(ROOT)}'")

def parse_page(path: Path):
    parser = PageParser()
    try:
        parser.feed(path.read_text(encoding="utf-8"))
        parser.close()
    except (OSError, UnicodeError) as exc:
        ERRORS.append(f"{path.relative_to(ROOT)}: cannot read HTML: {exc}")
    return parser.targets, parser.references

def main():
    pages = sorted(ROOT.rglob("*.html"))
    if not pages:
        ERRORS.append("No HTML pages found.")
    parsed = {}
    for page in pages:
        parsed[page] = parse_page(page)
    for page, (targets, refs) in parsed.items():
        for raw, kind in refs:
            check_reference(page, raw, kind, targets)
    css_files = sorted(ROOT.rglob("*.css"))
    css_pattern = re.compile(r"url\\(\\s*(['\\"]?)(.*?)\\1\\s*\\)", re.IGNORECASE)
    for css in css_files:
        try:
            text = css.read_text(encoding="utf-8")
        except (OSError, UnicodeError) as exc:
            ERRORS.append(f"{css.relative_to(ROOT)}: cannot read CSS: {exc}")
            continue
        for raw in css_pattern.findall(text):
            value = raw[1].strip()
            if value and not value.startswith(("data:", "#")):
                check_reference(css, value, "CSS asset")
    if ERRORS:
        print("SITE VALIDATION FAILED")
        for error in ERRORS:
            print(" - " + error)
        return 1
    print(f"SITE VALIDATION PASSED: {len(pages)} HTML pages and {len(css_files)} CSS files; local links, anchors, and referenced assets resolve.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
