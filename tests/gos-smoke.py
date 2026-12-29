#!/usr/bin/env python3
"""Dependency-free structural and syntax checks for GOS-001A/B."""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "genesis-os" / "index.html"
SW = ROOT / "genesis-os" / "sw.js"
BROWSER_TESTS = [ROOT / "tests" / name for name in ("gos-browser.spec.js", "gos-001b-storage.spec.js")]
STORAGE_MODULE = ROOT / "genesis-os" / "storage-v2.js"
MANIFEST = ROOT / "genesis-os" / "manifest.webmanifest"
html = APP.read_text(encoding="utf-8")
sw = SW.read_text(encoding="utf-8")
browser_tests = "\n".join(path.read_text(encoding="utf-8") for path in BROWSER_TESTS)
storage_module = STORAGE_MODULE.read_text(encoding="utf-8")
manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))

class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.labels, self.scripts, self.links = [], 0, [], []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"): self.ids.append(a["id"])
        if tag == "label": self.labels += 1
        if tag == "script" and a.get("src"): self.scripts.append(a["src"])
        if tag == "a" and a.get("href"): self.links.append(a["href"])

p = Audit()
p.feed(html)
p.close()
assert len(p.ids) == len(set(p.ids)), "Duplicate HTML id"
assert p.labels >= 8, "Expected visible form labels are missing"
assert p.scripts == ["./storage-v2.js"], "Only the local GOS-001B storage module may load as a script"
assert "indexedDB.open" in storage_module, "IndexedDB persistence is missing"
assert "navigator.serviceWorker.register" in html, "Service worker registration is missing"
assert "Idea Inbox" in html and "Resume card" in html, "Core workflow views are missing"
assert "guided" in html and "independent" in html and "adaptive" in html, "Adaptive guidance modes are missing"
assert "gentle" in html and "focused" in html and "flexible" in html, "Adaptive pace modes are missing"
assert "simple" in html and "standard" in html and "advanced" in html, "Interface modes are missing"
assert "pre-restore recovery snapshot" in html, "Import replacement confirmation is missing"
assert "durableSnapshot" in html, "Last-known-good workspace recovery is missing"
assert "GenesisGOS001BStorage.open()" in html, "Mission Control is not using the GOS-001B repository"
assert "repository.saveWorkspace(state)" in html, "Workspace revisions are not persisted through the repository"
assert "repository.restoreSnapshot(snapshotId" in html, "Saved recovery points cannot be restored from the interface"
assert "snapshotSelect" in html and "restoreSnapshotBtn" in html, "Recovery point controls are missing"
assert "GenesisGOS001BStorage" in storage_module, "GOS-001B repository module is missing"
assert "legacy-migration-source" in storage_module, "GOS-001A migration source preservation is missing"
assert "supersedesRevision" in storage_module and "journal" in storage_module, "Revision history or mutation journal is missing"
assert "SHA-256" in storage_module and "GENESIS-GOS-BACKUP" in storage_module, "Backup integrity contract is missing"
for marker in ["migrates GOS-001A data", "immutable revisions", "atomically persists workspace", "rejects malformed legacy workspace", "aborted revision transaction", "backup digest rejects tampering", "rejects backups with missing revision history", "aborted multi-record workspace save", "canonical backup serialization", "rejects duplicate record IDs", "missing journal events", "restores a selected local recovery snapshot", "retries an interrupted legacy migration", "aborted restore leaves the live workspace unchanged", "unsupported future metadata schema", "oversized backup"]:
    assert marker in browser_tests, f"Expected GOS-001B browser test is missing: {marker}"
for marker in ["Synthetic storage quota failure", "runs automated accessibility checks", "narrow mobile viewport", "keyboard users can reach", "browser storage is unavailable", "unreadable GOS-001B workspace", "missing workspace record over existing history", "existing records when workspace metadata is missing", "write transaction is interrupted", "creates and restores a local recovery point"]:
    assert marker in browser_tests, f"Expected browser acceptance test is missing: {marker}"
assert "../genesis-command-universe/" in p.links, "Command Universe return link is missing"
assert manifest["start_url"] == "./index.html" and manifest["display"] == "standalone", "PWA manifest is incomplete"
assert 'caches.open(CACHE)' in sw and 'caches.match(req)' in sw, "Offline cache behavior is missing"
assert 'k.startsWith("gos001a-")' in sw, "Service worker must only clean up its own cache namespace"
assert '"./storage-v2.js"' in sw, "Offline shell must precache the durable storage module"

scripts = re.findall(r"<script>(.*?)</script>", html, flags=re.S)
assert len(scripts) == 1, "Expected one application script"
for source, suffix in [(scripts[0], ".js"), (sw, ".js"), (storage_module, ".js")] + [(path.read_text(encoding="utf-8"), ".js") for path in BROWSER_TESTS]:
    with tempfile.NamedTemporaryFile("w", suffix=suffix, encoding="utf-8") as f:
        f.write(source); f.flush()
        subprocess.run(["node", "--check", f.name], check=True)

print("PASS: GOS-001A structure plus GOS-001B repository module, migration preservation, revisions, journal, backup integrity, browser test syntax, IndexedDB, offline shell, and PWA manifest.")
