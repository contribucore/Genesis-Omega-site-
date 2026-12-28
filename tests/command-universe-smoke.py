#!/usr/bin/env python3
"""Dependency-free smoke checks for the local Genesis Command Universe prototype."""
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "genesis-command-universe" / "index.html"
source = HTML.read_text(encoding="utf-8")

class AuditParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.labels = 0
        self.forms = set()
        self.links = []
        self.external_scripts = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag == "label": self.labels += 1
        if tag == "form" and "id" in a: self.forms.add(a["id"])
        if tag == "a" and "href" in a: self.links.append(a["href"])
        if tag == "script" and a.get("src"): self.external_scripts.append(a["src"])

p = AuditParser()
p.feed(source)
p.close()
assert len(p.ids) == len(set(p.ids)), "Duplicate HTML id found"
assert {"captureForm", "projectForm"}.issubset(p.forms), "Expected intake/project forms missing"
assert p.labels >= 8, "Expected accessible form labels missing"
assert not p.external_scripts, "Prototype unexpectedly loads remote scripts"
assert "goc001-backup-v1" in source and "goc001-backup-v2" in source, "Current and legacy backup schema markers missing"
assert "MAX_FILE=2*1024*1024" in source, "Import file-size limit missing"
assert "function validateData(input)" in source, "Record-level validation missing"
assert "function exactKeys(record,allowed)" in source, "Unknown backup-field rejection missing"
assert "function uniqueIds(records)" in source, "Duplicate-ID validation missing"
assert "function upgradeLegacy(input)" in source, "Legacy backup migration missing"
assert "x.version===BACKUP_VERSION" in source, "Current backup restore path missing"
assert "function updateImportMode()" in source, "Import merge/replace preview missing"
assert "downloadBeforeReplace" in source, "Pre-replacement safety copy control missing"
assert "downloadUnreadable" in source and "loadBlocked" in source, "Unreadable-storage recovery protection missing"
assert "prefers-reduced-motion:reduce" in source, "Reduced-motion support missing"
assert "Do not enter passwords" in source, "Sensitive-data warning missing"
assert "hidden model thoughts" in source, "AI observability boundary missing"
assert "../command-center-prototype/recovery.html" in p.links, "Recovery link missing"
assert "../command-center-prototype/taskmaster.html" in p.links, "Taskmaster link missing"

scripts = re.findall(r"<script>(.*?)</script>", source, flags=re.S)
assert scripts, "No inline application script found"
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as f:
    f.write("\n".join(scripts)); f.flush()
    subprocess.run(["node", "--check", f.name], check=True)

print("PASS: HTML structure, unique IDs, forms, labels, local-only boundary, navigation, import validation/recovery safeguards, reduced motion, and JavaScript syntax.")
