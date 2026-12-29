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
      events: journal.filter(x => x.recordId === "project:revision-test").sort((a,b) => a.revision-b.revision) };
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

test("atomically persists workspace, profile, projects, milestones, tasks, and ideas", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    const state = {
      schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [{ id: "domain-project", name: "Domain test", outcome: "Persist each domain record", status: "active",
        milestones: [{ id: "m1", title: "First milestone", status: "open" }],
        tasks: [{ id: "t1", title: "First task", description: "Test atomic save", status: "ready", milestoneIndex: 0 }] }],
      ideas: [{ id: "idea-1", title: "Separate idea", note: "Keep this too", createdAt: "2026-12-28T00:00:00.000Z" }],
      events: []
    };
    await repo.saveWorkspace(state);
    const first = await repo.getRecords();
    const taskId = "task:domain-project:t1";
    const projectId = "project:domain-project";
    const task = first.find(record => record.id === taskId);
    state.projects[0].tasks[0].status = "doing";
    await repo.saveWorkspace(state);
    const records = await repo.getRecords();
    const revisions = await repo.getRevisions();
    const journal = await repo.getJournal();
    const result = {
      types: [...new Set(records.map(record => record.recordType))].sort(),
      taskRevision: records.find(record => record.id === taskId).revision,
      projectRevision: records.find(record => record.id === projectId).revision,
      taskHistory: revisions.filter(record => record.id === taskId).map(record => record.content.status),
      taskJournal: journal.filter(event => event.recordId === taskId).sort((a,b) => a.revision-b.revision).map(event => event.operation),
      firstTaskRevision: task.revision
    };
    repo.close();
    return result;
  });
  expect(result.types).toEqual(["idea", "milestone", "profile", "project", "task", "workspace"]);
  expect(result.taskRevision).toBe(2);
  expect(result.projectRevision).toBe(1);
  expect(result.firstTaskRevision).toBe(1);
  expect(result.taskHistory).toEqual(["ready", "doing"]);
  expect(result.taskJournal).toEqual(["create", "revise"]);
});

test("rejects malformed legacy workspace without changing its source", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("GenesisGOS001A", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("workspace");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const malformed = { schema: "unknown.legacy.schema", profile: {}, projects: [], ideas: [], events: [] };
    await new Promise((resolve, reject) => {
      const tx = db.transaction("workspace", "readwrite");
      tx.objectStore("workspace").put(malformed, "gos001a_workspace_v1");
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    let rejected = false;
    try { await GenesisGOS001BStorage.open(); } catch (_) { rejected = true; }
    const check = await new Promise((resolve, reject) => {
      const request = indexedDB.open("GenesisGOS001A", 1);
      request.onsuccess = () => {
        const source = request.result;
        const get = source.transaction("workspace", "readonly").objectStore("workspace").get("gos001a_workspace_v1");
        get.onsuccess = () => { const value = get.result; source.close(); resolve(value); };
        get.onerror = () => reject(get.error);
      };
      request.onerror = () => reject(request.error);
    });
    return { rejected, sourceSchema: check.schema };
  });
  expect(result.rejected).toBeTruthy();
  expect(result.sourceSchema).toBe("unknown.legacy.schema");
});

test("rejects backups with missing revision history even when the digest is recomputed", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.saveWorkspace({
      schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: []
    });
    const backup = await repo.exportBackup();
    backup.payload.revisions = backup.payload.revisions.filter(revision => !(revision.id === "workspace:main" && revision.revision === 1));
    backup.recordCounts.revisions = backup.payload.revisions.length;
    const bytes = new TextEncoder().encode(GenesisGOS001BStorage.canonicalize(backup.payload));
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    backup.integrity.digest = Array.from(new Uint8Array(hash), value => value.toString(16).padStart(2, "0")).join("");
    let rejected = false;
    try { await repo.verifyBackup(backup); } catch (_) { rejected = true; }
    repo.close();
    return rejected;
  });
  expect(result).toBeTruthy();
});

test("retries an interrupted legacy migration without changing the original source", async ({ page }) => {
  await createLegacyWorkspace(page);
  const result = await page.evaluate(async () => {
    const originalPut = IDBObjectStore.prototype.put;
    let interrupted = false;
    IDBObjectStore.prototype.put = function (...args) {
      const request = originalPut.apply(this, args);
      if (this.name === "records" && !interrupted) {
        interrupted = true;
        this.transaction.abort();
      }
      return request;
    };
    let firstAttemptFailed = false;
    try { await GenesisGOS001BStorage.open(); } catch (_) { firstAttemptFailed = true; }
    IDBObjectStore.prototype.put = originalPut;
    const repo = await GenesisGOS001BStorage.open();
    const workspace = await repo.getRecord("workspace:main");
    const migratedProject = await repo.getRecord("project:legacy-project-1");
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
    const answer = { firstAttemptFailed, migrated: repo.meta.migratedFrom, workspace: workspace.content.schema,
      project: migratedProject.content.name, sourceStillPresent: original.projects[0].name };
    repo.close();
    return answer;
  });
  expect(result.firstAttemptFailed).toBeTruthy();
  expect(result.migrated).toBe("gos001a.v1");
  expect(result.workspace).toBe("gos001a.v1");
  expect(result.project).toBe("Preserved mission");
  expect(result.sourceStillPresent).toBe("Preserved mission");
});

test("aborted restore leaves the live workspace unchanged and preserves a recovery snapshot", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    const state = pace => ({ schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace, interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: [] });
    await repo.saveWorkspace(state("focused"));
    const backup = await repo.exportBackup();
    await repo.saveWorkspace(state("steady"));
    const originalPut = IDBObjectStore.prototype.put;
    let interrupted = false;
    IDBObjectStore.prototype.put = function (...args) {
      const request = originalPut.apply(this, args);
      if (this.name === "records" && !interrupted) {
        interrupted = true;
        this.transaction.abort();
      }
      return request;
    };
    let failed = false;
    try { await repo.restoreBackup(backup, { confirmReplace: true }); } catch (_) { failed = true; }
    IDBObjectStore.prototype.put = originalPut;
    const workspace = await repo.getRecord("workspace:main");
    const snapshots = await repo.getSnapshots();
    const answer = { failed, pace: workspace.content.profile.pace, hasPreRestore: snapshots.some(item => item.kind === "pre-restore") };
    repo.close();
    return answer;
  });
  expect(result.failed).toBeTruthy();
  expect(result.pace).toBe("steady");
  expect(result.hasPreRestore).toBeTruthy();
});

test("rejects duplicate record IDs even when the backup digest is recomputed", async ({ page }) => {
  const rejected = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.saveWorkspace({ schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: [] });
    const backup = await repo.exportBackup();
    backup.payload.records.push(structuredClone(backup.payload.records[0]));
    backup.recordCounts.records = backup.payload.records.length;
    backup.integrity.digest = await (async () => {
      const bytes = new TextEncoder().encode(GenesisGOS001BStorage.canonicalize(backup.payload));
      const hash = await crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(hash), value => value.toString(16).padStart(2, "0")).join("");
    })();
    let failed = false;
    try { await repo.verifyBackup(backup); } catch (_) { failed = true; }
    repo.close();
    return failed;
  });
  expect(rejected).toBeTruthy();
});

test("rejects missing journal events even when the backup digest is recomputed", async ({ page }) => {
  const rejected = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.saveWorkspace({ schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: [] });
    const backup = await repo.exportBackup();
    backup.payload.journal.pop();
    backup.recordCounts.journal = backup.payload.journal.length;
    const bytes = new TextEncoder().encode(GenesisGOS001BStorage.canonicalize(backup.payload));
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    backup.integrity.digest = Array.from(new Uint8Array(hash), value => value.toString(16).padStart(2, "0")).join("");
    let failed = false;
    try { await repo.verifyBackup(backup); } catch (_) { failed = true; }
    repo.close();
    return failed;
  });
  expect(rejected).toBeTruthy();
});

test("restores a selected local recovery snapshot and preserves the pre-restore state", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    const original = { schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: [] };
    await repo.saveWorkspace(original);
    const point = await repo.createSnapshot("manual");
    const changed = structuredClone(original);
    changed.profile.pace = "focused";
    await repo.saveWorkspace(changed);
    const restored = await repo.restoreSnapshot(point.id, { confirmReplace: true });
    const workspace = await repo.getRecord("workspace:main");
    const snapshots = await repo.getSnapshots();
    const result = { pace: workspace.content.profile.pace, restored: restored.restored,
      hasPreRestore: snapshots.some(snapshot => snapshot.kind === "pre-restore"),
      originalPointStillExists: snapshots.some(snapshot => snapshot.id === point.id) };
    repo.close();
    return result;
  });
  expect(result.restored).toBeTruthy();
  expect(result.pace).toBe("steady");
  expect(result.hasPreRestore).toBeTruthy();
  expect(result.originalPointStillExists).toBeTruthy();
});

test("refuses an unsupported future metadata schema without overwriting records", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.saveWorkspace({ schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: [] });
    repo.close();
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("GenesisGOS001B", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    await new Promise((resolve, reject) => {
      const tx = db.transaction("meta", "readwrite");
      const store = tx.objectStore("meta");
      const get = store.get("workspace");
      get.onsuccess = () => store.put({ ...get.result, schemaVersion: 99 }, "workspace");
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    let rejected = false;
    try { await GenesisGOS001BStorage.open(); } catch (_) { rejected = true; }
    const check = await new Promise((resolve, reject) => {
      const request = indexedDB.open("GenesisGOS001B", 1);
      request.onsuccess = () => {
        const source = request.result;
        const tx = source.transaction(["meta", "records"], "readonly");
        const metaRequest = tx.objectStore("meta").get("workspace");
        const recordRequest = tx.objectStore("records").get("workspace:main");
        tx.oncomplete = () => { source.close(); resolve({ version: metaRequest.result.schemaVersion, record: recordRequest.result }); };
        tx.onerror = () => reject(tx.error);
      };
      request.onerror = () => reject(request.error);
    });
    return { rejected, version: check.version, workspace: check.record.content.schema };
  });
  expect(result.rejected).toBeTruthy();
  expect(result.version).toBe(99);
  expect(result.workspace).toBe("gos001a.v1");
});

test("rejects an oversized backup before attempting restore", async ({ page }) => {
  const rejected = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    await repo.saveWorkspace({ schema: "gos001a.v1",
      profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
      projects: [], ideas: [], events: [] });
    const backup = await repo.exportBackup();
    backup.payload.padding = "x".repeat(2 * 1024 * 1024);
    const bytes = new TextEncoder().encode(GenesisGOS001BStorage.canonicalize(backup.payload));
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    backup.integrity.digest = Array.from(new Uint8Array(hash), value => value.toString(16).padStart(2, "0")).join("");
    let failed = false;
    try { await repo.verifyBackup(backup); } catch (error) { failed = /2 MB limit/.test(error.message); }
    repo.close();
    return failed;
  });
  expect(rejected).toBeTruthy();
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

test("aborted multi-record workspace save commits none of its domain changes", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const repo = await GenesisGOS001BStorage.open();
    const originalAdd = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (...args) {
      const request = originalAdd.apply(this, args);
      if (this.name === "revisions" && window.__abortBatchSave) {
        window.__abortBatchSave = false;
        this.transaction.abort();
      }
      return request;
    };
    window.__abortBatchSave = true;
    let failed = false;
    try {
      await repo.saveWorkspace({
        schema: "gos001a.v1",
        profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" },
        projects: [{ id: "atomic-batch", name: "Atomic batch", outcome: "No partial save", status: "active",
          milestones: [{ id: "m1", title: "Milestone", status: "open" }],
          tasks: [{ id: "t1", title: "Task", description: "Atomic save", status: "ready", milestoneIndex: 0 }] }],
        ideas: [], events: []
      });
    } catch (_) { failed = true; }
    IDBObjectStore.prototype.add = originalAdd;
    const records = await repo.getRecords();
    const revisions = await repo.getRevisions();
    const journal = await repo.getJournal();
    const result = {
      failed,
      partialProject: records.some(record => record.id === "project:atomic-batch"),
      partialTask: records.some(record => record.id === "task:atomic-batch:t1"),
      workspaceRevision: records.find(record => record.id === "workspace:main").revision,
      projectJournal: journal.some(event => event.recordId === "project:atomic-batch"),
      revisionCount: revisions.length
    };
    repo.close();
    return result;
  });
  expect(result.failed).toBeTruthy();
  expect(result.partialProject).toBeFalsy();
  expect(result.partialTask).toBeFalsy();
  expect(result.workspaceRevision).toBe(1);
  expect(result.projectJournal).toBeFalsy();
  expect(result.revisionCount).toBe(1);
});

test("canonical backup serialization ignores object key insertion order", async ({ page }) => {
  const equal = await page.evaluate(() => GenesisGOS001BStorage.canonicalize({ z: 1, nested: { b: 2, a: 3 } }) ===
    GenesisGOS001BStorage.canonicalize({ nested: { a: 3, b: 2 }, z: 1 }));
  expect(equal).toBeTruthy();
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
