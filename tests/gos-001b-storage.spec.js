const { test, expect } = require("@playwright/test");
const path = require("path");

test.beforeEach(async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/");
  await page.addScriptTag({ url: "http://127.0.0.1:4173/genesis-os/storage-v2.js" });
});

async function createLegacyWorkspace(page) {
  await page.evaluate(async () => {
    const request = indexedDB.open("GenesisGOS001A", 1);
    const db = await new Promise((resolve, reject) => {
      request.onupgradeneeded = () => request.result.createObjectStore("workspace");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const legacy = {
      schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [{ id: "legacy-project-1", name: "Preserved mission", outcome: "Keep every original", status: "active", milestones: [], tasks: [] }],
      ideas: [{ id: "legacy-idea-1", title: "Preserved idea", note: "Original note", createdAt: "2026-12-28T00:00:00.000Z" }],
      events: [{ id: "legacy-event-1", at: "2026-12-28T00:00:00.000Z", message: "Original event" }]
    };
    await new Promise((resolve, reject) => {
      const tx = db.transaction("workspace", "readwrite");
      tx.objectStore("workspace").put(legacy, "gos001a_workspace_v1");
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
    db.close();
  });
}

test("migrates GOS-001A data while retaining an untouched legacy source copy", async ({ page }) => {
  await createLegacyWorkspace(page);
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    const records = await repo.getRecords();
    const snapshots = await repo.getSnapshots();
    const legacyDB = await new Promise((resolve, reject) => {
      const request = indexedDB.open("GenesisGOS001A", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const original = await new Promise((resolve, reject) => {
      const request = legacyDB.transaction("workspace", "readonly").objectStore("workspace").get("gos001a_workspace_v1");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    legacyDB.close();
    const result = { migratedFrom: repo.meta.migratedFrom, status: repo.meta.migrationStatus,
      recordIds: records.map(record => record.id).sort(),
      hasLegacySnapshot: snapshots.some(snapshot => snapshot.kind === "legacy-migration-source"),
      originalProject: original.projects[0].name, originalIdea: original.ideas[0].title };
    repo.close();
    return result;
  });
  expect(result.migratedFrom).toBe("gos001a.v1");
  expect(result.status).toBe("migrated-and-source-preserved");
  expect(result.recordIds).toContain("project:legacy-project-1");
  expect(result.recordIds).toContain("idea:legacy-idea-1");
  expect(result.hasLegacySnapshot).toBeTruthy();
  expect(result.originalProject).toBe("Preserved mission");
  expect(result.originalIdea).toBe("Preserved idea");
});

test("stores immutable revisions and their journal entries together", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.putRecord({ id: "project:revision-test", recordType: "project", content: { title: "Original" } });
    await repo.putRecord({ id: "project:revision-test", recordType: "project", content: { title: "Revised" } });
    const records = await repo.getRecords();
    const revisions = await repo.getRevisions();
    const journal = await repo.getJournal();
    const result = { current: records.find(x => x.id === "project:revision-test"),
      history: revisions.filter(x => x.id === "project:revision-test").sort((a,b) => a.revision-b.revision),
      events: journal.filter(x => x.recordId === "project:revision-test") };
    repo.close();
    return result;
  });
  expect(result.current.revision).toBe(2);
  expect(result.current.content.title).toBe("Revised");
  expect(result.history).toHaveLength(2);
  expect(result.history[0].content.title).toBe("Original");
  expect(result.history[1].supersedesRevision).toBe(1);
  expect(result.events.map(x => x.operation)).toEqual(["create", "revise"]);
});

test("aborted revision transaction does not leave a record or journal fragment", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    const originalAdd = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (...args) {
      const request = originalAdd.apply(this, args);
      if (this.name === "revisions" && window.__abortGOSWrite) {
        window.__abortGOSWrite = false;
        this.transaction.abort();
      }
      return request;
    };
    window.__abortGOSWrite = true;
    let failed = false;
    try { await repo.putRecord({ id: "project:atomic-test", recordType: "project", content: { title: "Must not partially save" } }); }
    catch (_) { failed = true; }
    IDBObjectStore.prototype.add = originalAdd;
    const records = await repo.getRecords();
    const journal = await repo.getJournal();
    const result = { failed, recordExists: records.some(x => x.id === "project:atomic-test"),
      journalExists: journal.some(x => x.recordId === "project:atomic-test") };
    repo.close();
    return result;
  });
  expect(result.failed).toBeTruthy();
  expect(result.recordExists).toBeFalsy();
  expect(result.journalExists).toBeFalsy();
});

test("backup digest rejects tampering and explicit restore creates a pre-restore snapshot", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.putRecord({ id: "project:backup-test", recordType: "project", content: { title: "Backed up" } });
    const backup = await repo.exportBackup();
    const valid = await repo.verifyBackup(backup);
    const altered = structuredClone(backup);
    altered.payload.records[0].content.title = "Tampered";
    let tamperRejected = false;
    try { await repo.verifyBackup(altered); } catch (_) { tamperRejected = true; }
    let confirmationRequired = false;
    try { await repo.restoreBackup(backup); } catch (_) { confirmationRequired = true; }
    const restored = await repo.restoreBackup(backup, { confirmReplace: true });
    const snapshots = await repo.getSnapshots();
    const result = { valid: valid.valid, tamperRejected, confirmationRequired,
      restored: restored.restored, snapshotExists: snapshots.some(x => x.id === restored.preRestoreSnapshotId) };
    repo.close();
    return result;
  });
  expect(result.valid).toBeTruthy();
  expect(result.tamperRejected).toBeTruthy();
  expect(result.confirmationRequired).toBeTruthy();
  expect(result.restored).toBeTruthy();
  expect(result.snapshotExists).toBeTruthy();
});
