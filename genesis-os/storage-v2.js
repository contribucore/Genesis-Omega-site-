/* GOS-001B durable local repository.
 * Local-only prototype. SHA-256 is corruption detection, not authenticity or encryption.
 * The GOS-001A database is read-only during migration and is never deleted or upgraded.
 */
(function (root) {
  "use strict";
  const DB_NAME = "GenesisGOS001B";
  const DB_VERSION = 1;
  const LEGACY_DB = "GenesisGOS001A";
  const LEGACY_STORE = "workspace";
  const LEGACY_KEY = "gos001a_workspace_v1";
  const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
  const clone = value => structuredClone(value);
  const now = () => new Date().toISOString();
  const id = () => root.crypto?.randomUUID?.() || ("gos-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2));
  const requestValue = request => new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB request failed"));
  });
  const transactionDone = tx => new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    tx.onerror = () => reject(tx.error || new Error("IndexedDB transaction failed"));
  });
  function canonical(value) {
    if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
    if (value && typeof value === "object") {
      return "{" + Object.keys(value).sort().map(key => JSON.stringify(key) + ":" + canonical(value[key])).join(",") + "}";
    }
    return JSON.stringify(value);
  }
  async function digest(value) {
    if (!root.crypto?.subtle) throw new Error("SHA-256 is unavailable in this browser context.");
    const bytes = new TextEncoder().encode(canonical(value));
    const hash = await root.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
  }
  function validateLegacy(x) {
    if (!x || x.schema !== "gos001a.v1" || !x.profile || !Array.isArray(x.projects) ||
        !Array.isArray(x.ideas) || !Array.isArray(x.events)) throw new Error("Legacy workspace is malformed or uses an unsupported schema.");
    if (x.projects.length > 200 || x.ideas.length > 500 || x.events.length > 100) throw new Error("Workspace exceeds record limits.");
    const allowed = {
      guidance: ["guided", "balanced", "independent", "adaptive"],
      pace: ["gentle", "steady", "focused", "flexible"],
      interfaceMode: ["simple", "standard", "advanced", "adaptive"],
      textSize: ["normal", "large"], contrastMode: ["normal", "high"], motionMode: ["system", "reduced"]
    };
    for (const [key, values] of Object.entries(allowed)) if (!values.includes(x.profile[key])) throw new Error("Invalid workspace preference: " + key);
    const projectIds = new Set();
    for (const project of x.projects) {
      if (!project || typeof project.id !== "string" || !project.id || projectIds.has(project.id) ||
          typeof project.name !== "string" || !project.name.trim() || project.name.length > 140 ||
          typeof project.outcome !== "string" || project.outcome.length > 1000 ||
          !["active", "paused", "complete"].includes(project.status) ||
          !Array.isArray(project.milestones) || project.milestones.length > 100 ||
          !Array.isArray(project.tasks) || project.tasks.length > 500) throw new Error("Invalid project record.");
      projectIds.add(project.id);
      const milestoneIds = new Set();
      for (const milestone of project.milestones) {
        if (!milestone || typeof milestone.id !== "string" || !milestone.id || milestoneIds.has(milestone.id) ||
            typeof milestone.title !== "string" || !milestone.title.trim() || milestone.title.length > 180 ||
            !["open", "verified"].includes(milestone.status)) throw new Error("Invalid milestone record.");
        milestoneIds.add(milestone.id);
      }
      const taskIds = new Set();
      for (const task of project.tasks) {
        if (!task || typeof task.id !== "string" || !task.id || taskIds.has(task.id) ||
            typeof task.title !== "string" || !task.title.trim() || task.title.length > 180 ||
            typeof task.description !== "string" || task.description.length > 500 ||
            !["ready", "doing", "waiting", "blocked", "review", "verified", "done"].includes(task.status) ||
            !Number.isInteger(task.milestoneIndex) || task.milestoneIndex < 0 || task.milestoneIndex >= project.milestones.length) {
          throw new Error("Invalid task record.");
        }
        taskIds.add(task.id);
      }
    }
    const ideaIds = new Set();
    for (const idea of x.ideas) {
      if (!idea || typeof idea.id !== "string" || !idea.id || ideaIds.has(idea.id) ||
          typeof idea.title !== "string" || !idea.title.trim() || idea.title.length > 180 ||
          typeof idea.note !== "string" || idea.note.length > 1000 || typeof idea.createdAt !== "string") {
        throw new Error("Invalid idea record.");
      }
      ideaIds.add(idea.id);
    }
    if (x.activeProjectId !== null && x.activeProjectId !== undefined && !projectIds.has(x.activeProjectId)) {
      throw new Error("Active project reference is invalid.");
    }
    if (x.events.some(event => !event || typeof event.id !== "string" || typeof event.at !== "string" ||
        typeof event.message !== "string" || event.message.length > 300)) throw new Error("Invalid activity record.");
    return x;
  }
  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const store of ["meta", "records", "revisions", "journal", "snapshots"]) {
          if (!db.objectStoreNames.contains(store)) db.createObjectStore(store);
        }
      };
      let settled = false;
      request.onsuccess = () => {
        if (settled) { request.result.close(); return; }
        settled = true;
        resolve(request.result);
      };
      request.onerror = () => {
        if (settled) return;
        settled = true;
        reject(request.error || new Error("GOS-001B database could not open."));
      };
      request.onblocked = () => {
        if (settled) return;
        settled = true;
        reject(new Error("GOS-001B database upgrade is blocked by another tab."));
      };
    });
  }
  async function readLegacyWorkspace() {
    if (typeof indexedDB.databases === "function") {
      const names = await indexedDB.databases();
      if (!names.some(entry => entry.name === LEGACY_DB)) return null;
    }
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(LEGACY_DB, 1);
      let missing = false;
      request.onupgradeneeded = () => {
        missing = true;
        request.transaction.abort();
      };
      request.onsuccess = () => {
        const db = request.result;
        if (missing || !db.objectStoreNames.contains(LEGACY_STORE)) {
          db.close();
          resolve(null);
          return;
        }
        const tx = db.transaction(LEGACY_STORE, "readonly");
        const get = tx.objectStore(LEGACY_STORE).get(LEGACY_KEY);
        get.onsuccess = () => { const value = get.result; db.close(); resolve(value ?? null); };
        get.onerror = () => { db.close(); reject(get.error || new Error("Legacy workspace read failed.")); };
      };
      request.onerror = () => {
        if (missing || request.error?.name === "AbortError") resolve(null);
        else reject(request.error || new Error("Legacy database could not be read."));
      };
    });
  }
  function makeEnvelope(recordType, recordId, content, timestamp) {
    return { id: recordId, recordType, schemaVersion: 1, createdAt: timestamp, updatedAt: timestamp, revision: 1, content: clone(content) };
  }
  async function open() {
    const db = await openDatabase();
    try {
    const earlyMeta = await requestValue(db.transaction("meta", "readonly").objectStore("meta").get("workspace"));
    if (earlyMeta) {
      if (earlyMeta.schemaVersion !== 1) throw new Error("Unsupported workspace metadata schema; recovery is required.");
      const existingWorkspace = await requestValue(db.transaction("records", "readonly").objectStore("records").get("workspace:main"));
      if (!existingWorkspace) throw new Error("Workspace record is missing; recovery is required. No automatic reset was performed.");
      return createRepository(db, earlyMeta);
    }
    const legacy = await readLegacyWorkspace();
    const legacyDigest = legacy === null ? null : await digest(legacy);
    const tx = db.transaction(["meta", "records", "revisions", "journal", "snapshots"], "readwrite");
    const metaStore = tx.objectStore("meta");
    const existing = await requestValue(metaStore.get("workspace"));
    const existingCounts = await Promise.all(["records", "revisions", "journal", "snapshots"].map(name => requestValue(tx.objectStore(name).count())));
    if (existing && existing.schemaVersion !== 1) throw new Error("Unsupported workspace metadata schema; recovery is required.");
    if (!existing && existingCounts.some(count => count > 0)) {
      throw new Error("Workspace metadata is missing while stored data remains; no automatic reset was performed.");
    }
    if (!existing) {
      const timestamp = now();
      const workspaceId = id();
      const records = [];
      const revisions = [];
      const journal = [];
      if (legacy !== null) {
        validateLegacy(legacy);
        const add = (type, sourceId, content) => {
          const envelope = makeEnvelope(type, type + ":" + sourceId, content, timestamp);
          records.push(envelope);
          revisions.push(envelope);
          journal.push({ id: id(), recordId: envelope.id, revision: 1, operation: "migrate", at: timestamp, schemaVersion: 1 });
        };
        add("profile", "owner", legacy.profile);
        for (const project of legacy.projects) {
          const { milestones = [], tasks = [], ...projectCore } = project;
          add("project", project.id, projectCore);
          for (const milestone of milestones) add("milestone", project.id + ":" + milestone.id, { projectId: project.id, ...milestone });
          for (const task of tasks) add("task", project.id + ":" + task.id, { projectId: project.id, ...task });
        }
        for (const idea of legacy.ideas) add("idea", idea.id, idea);
        const legacySnapshot = { id: "legacy-" + workspaceId, kind: "legacy-migration-source", createdAt: timestamp,
          payload: clone(legacy), integrity: { algorithm: "SHA-256", digest: legacyDigest } };
        tx.objectStore("snapshots").put(legacySnapshot, legacySnapshot.id);
      }
      const initialWorkspace = legacy === null
        ? { schema: "gos001a.v1", profile: { guidance: "adaptive", pace: "steady", interfaceMode: "adaptive", textSize: "normal", contrastMode: "normal", motionMode: "system" }, projects: [], ideas: [], events: [] }
        : legacy;
      const workspaceRecord = makeEnvelope("workspace", "workspace:main", initialWorkspace, timestamp);
      records.push(workspaceRecord);
      revisions.push(workspaceRecord);
      journal.push({ id: id(), recordId: workspaceRecord.id, revision: 1, operation: "initialize", at: timestamp, schemaVersion: 1 });
      for (const record of records) tx.objectStore("records").put(record, record.id);
      for (const revision of revisions) tx.objectStore("revisions").put(revision, revision.id + "@" + revision.revision);
      for (const event of journal) tx.objectStore("journal").put(event, event.id);
      metaStore.put({ schemaVersion: 1, workspaceId, createdAt: timestamp, migratedFrom: legacy === null ? null : "gos001a.v1", migrationStatus: legacy === null ? "initialized-empty" : "migrated-and-source-preserved" }, "workspace");
    }
    await transactionDone(tx);
    const meta = await requestValue(db.transaction("meta", "readonly").objectStore("meta").get("workspace"));
    const workspace = await requestValue(db.transaction("records", "readonly").objectStore("records").get("workspace:main"));
    if (!workspace) throw new Error("Workspace record is missing; recovery is required. No automatic reset was performed.");
    if (meta.migratedFrom === "gos001a.v1") {
      const sourceSnapshot = await requestValue(db.transaction("snapshots", "readonly").objectStore("snapshots").get("legacy-" + meta.workspaceId));
      if (!sourceSnapshot || sourceSnapshot.integrity?.algorithm !== "SHA-256" ||
          await digest(sourceSnapshot.payload) !== sourceSnapshot.integrity.digest) {
        throw new Error("The preserved GOS-001A migration source snapshot failed verification. Recovery is required.");
      }
    }
    return createRepository(db, meta);
    } catch (error) {
      db.close();
      throw error;
    }
  }
  function createRepository(db, meta) {
    let closed = false;
    const ensureOpen = () => { if (closed) throw new Error("Repository is closed."); };
    async function readAll(storeName) {
      ensureOpen();
      const tx = db.transaction(storeName, "readonly");
      const values = await requestValue(tx.objectStore(storeName).getAll());
      await transactionDone(tx);
      return values;
    }
    async function readMany(storeNames) {
      ensureOpen();
      const tx = db.transaction(storeNames, "readonly");
      const values = await Promise.all(storeNames.map(name => requestValue(tx.objectStore(name).getAll())));
      await transactionDone(tx);
      return values;
    }
    async function getRecord(recordId) {
      ensureOpen();
      const tx = db.transaction("records", "readonly");
      const value = await requestValue(tx.objectStore("records").get(recordId));
      await transactionDone(tx);
      return value ? clone(value) : null;
    }
    async function putRecords(inputs) {
      ensureOpen();
      if (!Array.isArray(inputs) || !inputs.length) throw new Error("At least one record is required.");
      const seen = new Set();
      for (const input of inputs) {
        if (!input || typeof input.id !== "string" || !input.id || typeof input.recordType !== "string" || !input.recordType || !input.content || typeof input.content !== "object") {
          throw new Error("Each record needs an ID, type, and object content.");
        }
        if (seen.has(input.id)) throw new Error("A batch cannot contain duplicate record IDs.");
        seen.add(input.id);
      }
      const tx = db.transaction(["records", "revisions", "journal"], "readwrite");
      const records = tx.objectStore("records");
      const priorRecords = await Promise.all(inputs.map(input => requestValue(records.get(input.id))));
      const timestamp = now();
      const prepared = [];
      for (let index = 0; index < inputs.length; index++) {
        const input = inputs[index];
        const prior = priorRecords[index];
        if (prior && prior.recordType !== input.recordType) throw new Error("Record type cannot change for an existing ID.");
        if (prior && canonical(prior.content) === canonical(input.content)) continue;
        const revision = prior ? prior.revision + 1 : 1;
        const envelope = {
          id: input.id, recordType: input.recordType, schemaVersion: 1,
          createdAt: prior?.createdAt || timestamp, updatedAt: timestamp, revision,
          ...(prior ? { supersedesRevision: prior.revision } : {}),
          content: clone(input.content)
        };
        const event = { id: id(), recordId: input.id, revision, operation: prior ? "revise" : "create", at: timestamp, schemaVersion: 1 };
        records.put(envelope, envelope.id);
        tx.objectStore("revisions").add(envelope, envelope.id + "@" + revision);
        tx.objectStore("journal").add(event, event.id);
        prepared.push(envelope);
      }
      await transactionDone(tx);
      if (prepared.length) {
        const verifyTx = db.transaction("records", "readonly");
        const verified = await Promise.all(prepared.map(record => requestValue(verifyTx.objectStore("records").get(record.id))));
        await transactionDone(verifyTx);
        if (verified.some((record, index) => !record || record.revision !== prepared[index].revision || canonical(record.content) !== canonical(prepared[index].content))) {
          throw new Error("Committed records did not pass read-back verification.");
        }
      }
      return prepared.map(clone);
    }
    async function putRecord(input) {
      const saved = await putRecords([input]);
      return saved[0] || await getRecord(input.id);
    }
    async function saveWorkspace(state) {
      validateLegacy(state);
      const inputs = [{ id: "workspace:main", recordType: "workspace", content: state },
        { id: "profile:owner", recordType: "profile", content: state.profile }];
      for (const project of state.projects) {
        const { milestones = [], tasks = [], ...projectCore } = project;
        inputs.push({ id: "project:" + project.id, recordType: "project", content: projectCore });
        for (const milestone of milestones) inputs.push({ id: "milestone:" + project.id + ":" + milestone.id, recordType: "milestone", content: { projectId: project.id, ...milestone } });
        for (const task of tasks) inputs.push({ id: "task:" + project.id + ":" + task.id, recordType: "task", content: { projectId: project.id, ...task } });
      }
      for (const idea of state.ideas) inputs.push({ id: "idea:" + idea.id, recordType: "idea", content: idea });
      return putRecords(inputs);
    }
    async function createSnapshot(kind = "manual") {
      ensureOpen();
      const [records, revisions, journal] = await readMany(["records", "revisions", "journal"]);
      const payload = { workspaceId: meta.workspaceId, records, revisions, journal };
      const snapshot = { id: id(), kind, createdAt: now(), payload, integrity: { algorithm: "SHA-256", digest: await digest(payload) } };
      const tx = db.transaction("snapshots", "readwrite");
      tx.objectStore("snapshots").put(snapshot, snapshot.id);
      await transactionDone(tx);
      const saved = await requestValue(db.transaction("snapshots", "readonly").objectStore("snapshots").get(snapshot.id));
      if (!saved || saved.integrity.digest !== snapshot.integrity.digest) throw new Error("Recovery snapshot read-back verification failed.");
      return clone(saved);
    }
    async function exportBackup() {
      ensureOpen();
      const [records, revisions, journal, snapshots] = await readMany(["records", "revisions", "journal", "snapshots"]);
      const payload = { workspaceId: meta.workspaceId, records, revisions, journal, snapshots };
      const backup = {
        format: "GENESIS-GOS-BACKUP", formatVersion: 1, schemaVersion: 1,
        workspaceId: meta.workspaceId, createdAt: now(),
        recordCounts: { records: records.length, revisions: revisions.length, journal: journal.length, snapshots: snapshots.length },
        payload, integrity: { algorithm: "SHA-256", digest: await digest(payload) }
      };
      const bytes = new TextEncoder().encode(canonical(backup)).length;
      if (bytes > MAX_BACKUP_BYTES) throw new Error("Backup exceeds the 2 MB limit.");
      if (await digest(payload) !== backup.integrity.digest) throw new Error("Backup integrity could not be verified.");
      return backup;
    }
    async function verifyBackup(backup) {
      if (!backup || backup.format !== "GENESIS-GOS-BACKUP" || backup.formatVersion !== 1 || backup.schemaVersion !== 1 ||
          typeof backup.workspaceId !== "string" || !backup.workspaceId ||
          !backup.payload || !Array.isArray(backup.payload.records) || !Array.isArray(backup.payload.revisions) || !Array.isArray(backup.payload.journal) || !Array.isArray(backup.payload.snapshots) ||
          backup.workspaceId !== backup.payload.workspaceId || backup.integrity?.algorithm !== "SHA-256" ||
          typeof backup.integrity.digest !== "string") throw new Error("Unsupported or malformed backup.");
      if (new TextEncoder().encode(canonical(backup)).length > MAX_BACKUP_BYTES) throw new Error("Backup exceeds the 2 MB limit.");
      if (await digest(backup.payload) !== backup.integrity.digest) throw new Error("Backup integrity check failed.");
      if (backup.recordCounts?.records !== backup.payload.records.length ||
          backup.recordCounts?.revisions !== backup.payload.revisions.length ||
          backup.recordCounts?.journal !== backup.payload.journal.length ||
          backup.recordCounts?.snapshots !== backup.payload.snapshots.length) throw new Error("Backup manifest counts do not match its payload.");
      const ids = new Set();
      for (const record of backup.payload.records) {
        if (!record || typeof record.id !== "string" || !record.id || ids.has(record.id) ||
            typeof record.recordType !== "string" || !record.recordType || record.schemaVersion !== 1 ||
            typeof record.createdAt !== "string" || typeof record.updatedAt !== "string" ||
            !Number.isInteger(record.revision) || record.revision < 1 || !record.content || typeof record.content !== "object") {
          throw new Error("Backup contains an invalid or duplicate record.");
        }
        ids.add(record.id);
      }
      const workspaceRecord = backup.payload.records.find(record => record.id === "workspace:main");
      if (!workspaceRecord || workspaceRecord.recordType !== "workspace") throw new Error("Backup is missing a Genesis workspace record.");
      try { validateLegacy(workspaceRecord.content); }
      catch (error) { throw new Error("Backup workspace is invalid: " + error.message); }
      const revisionKeys = new Set();
      const revisionNumbers = new Map();
      for (const revision of backup.payload.revisions) {
        const key = revision?.id + "@" + revision?.revision;
        if (!revision || !ids.has(revision.id) || !Number.isInteger(revision.revision) || revision.revision < 1 ||
            revision.schemaVersion !== 1 || typeof revision.recordType !== "string" || !revision.content ||
            typeof revision.content !== "object" || revisionKeys.has(key)) {
          throw new Error("Backup contains an invalid revision.");
        }
        revisionKeys.add(key);
        if (!revisionNumbers.has(revision.id)) revisionNumbers.set(revision.id, new Set());
        revisionNumbers.get(revision.id).add(revision.revision);
      }
      for (const record of backup.payload.records) {
        const numbers = revisionNumbers.get(record.id) || new Set();
        if (!revisionKeys.has(record.id + "@" + record.revision) || numbers.size !== record.revision) {
          throw new Error("Backup is missing a record revision.");
        }
        for (let revision = 1; revision <= record.revision; revision++) {
          if (!numbers.has(revision)) throw new Error("Backup revision history contains a gap.");
        }
        const currentRevision = backup.payload.revisions.find(item => item.id === record.id && item.revision === record.revision);
        if (!currentRevision || canonical(currentRevision.content) !== canonical(record.content) || currentRevision.recordType !== record.recordType) {
          throw new Error("Current record does not match its latest immutable revision.");
        }
      }
      const snapshotIds = new Set();
      for (const snapshot of backup.payload.snapshots) {
        if (!snapshot || typeof snapshot.id !== "string" || !snapshot.id || snapshotIds.has(snapshot.id) || !snapshot.payload ||
            snapshot.integrity?.algorithm !== "SHA-256" || typeof snapshot.integrity.digest !== "string" ||
            await digest(snapshot.payload) !== snapshot.integrity.digest) {
          throw new Error("Backup contains an invalid recovery snapshot.");
        }
        snapshotIds.add(snapshot.id);
      }
      const journalIds = new Set();
      const journalRevisionKeys = new Set();
      for (const event of backup.payload.journal) {
        if (!event || typeof event.id !== "string" || !event.id || journalIds.has(event.id) || !ids.has(event.recordId) ||
            !Number.isInteger(event.revision) || event.revision < 1 || !revisionKeys.has(event.recordId + "@" + event.revision) ||
            event.schemaVersion !== 1 || typeof event.operation !== "string" || !["initialize", "migrate", "create", "revise", "restore"].includes(event.operation) ||
            typeof event.at !== "string") {
          throw new Error("Backup contains an invalid journal reference.");
        }
        journalIds.add(event.id);
        journalRevisionKeys.add(event.recordId + "@" + event.revision);
      }
      for (const key of revisionKeys) {
        if (!journalRevisionKeys.has(key)) throw new Error("Backup journal is missing a revision event.");
      }
      return { valid: true, recordCounts: { records: ids.size, revisions: revisionKeys.size, journal: journalIds.size, snapshots: backup.payload.snapshots.length } };
    }
    async function restoreSnapshot(snapshotId, options = {}) {
      ensureOpen();
      if (options.confirmReplace !== true) throw new Error("Snapshot restore requires explicit replace confirmation.");
      const snapshot = (await readAll("snapshots")).find(item => item.id === snapshotId);
      if (!snapshot || snapshot.kind === "legacy-migration-source" || !snapshot.payload?.workspaceId ||
          !Array.isArray(snapshot.payload.records) || !Array.isArray(snapshot.payload.revisions) || !Array.isArray(snapshot.payload.journal) ||
          snapshot.integrity?.algorithm !== "SHA-256" || await digest(snapshot.payload) !== snapshot.integrity.digest) {
        throw new Error("Selected recovery snapshot is unavailable, unsupported, or failed integrity verification.");
      }
      const payload = { ...clone(snapshot.payload), snapshots: [] };
      const backup = {
        format: "GENESIS-GOS-BACKUP", formatVersion: 1, schemaVersion: 1,
        workspaceId: payload.workspaceId, createdAt: now(),
        recordCounts: { records: payload.records.length, revisions: payload.revisions.length, journal: payload.journal.length, snapshots: 0 },
        payload, integrity: { algorithm: "SHA-256", digest: await digest(payload) }
      };
      return restoreBackup(backup, options);
    }
    async function restoreBackup(backup, options = {}) {
      ensureOpen();
      if (options.confirmReplace !== true) throw new Error("Restore requires explicit replace confirmation.");
      const verification = await verifyBackup(backup);
      const preRestoreSnapshot = await createSnapshot("pre-restore");
      const existingSnapshots = await readAll("snapshots");
      const tx = db.transaction(["meta", "records", "revisions", "journal", "snapshots"], "readwrite");
      const records = tx.objectStore("records");
      const revisions = tx.objectStore("revisions");
      const journal = tx.objectStore("journal");
      const snapshots = tx.objectStore("snapshots");
      records.clear(); revisions.clear(); journal.clear();
      for (const record of backup.payload.records) records.put(record, record.id);
      for (const revision of backup.payload.revisions) revisions.put(revision, revision.id + "@" + revision.revision);
      for (const event of backup.payload.journal) journal.put(event, event.id);
      for (const snapshot of backup.payload.snapshots) {
        const restoredSnapshot = { ...snapshot, id: "restored-" + id(), restoredFrom: snapshot.id };
        snapshots.put(restoredSnapshot, restoredSnapshot.id);
      }
      const workspaceRecord = backup.payload.records.find(record => record.id === "workspace:main");
      const restoreEvent = { id: id(), recordId: workspaceRecord.id, revision: workspaceRecord.revision, operation: "restore", at: now(), schemaVersion: 1 };
      if (backup.payload.records.length) journal.put(restoreEvent, restoreEvent.id);
      const nextMeta = { ...meta, workspaceId: backup.workspaceId, restoredAt: now() };
      tx.objectStore("meta").put(nextMeta, "workspace");
      await transactionDone(tx);
      Object.assign(meta, nextMeta);
      const [afterRecords, afterRevisions, afterJournal, afterSnapshots] = await readMany(["records", "revisions", "journal", "snapshots"]);
      const sortBy = (items, key) => items.slice().sort((a, b) => String(key(a)).localeCompare(String(key(b))));
      const sourceJournalIds = new Set(backup.payload.journal.map(event => event.id));
      const restoredSourceJournal = afterJournal.filter(event => sourceJournalIds.has(event.id));
      if (afterRecords.length !== verification.recordCounts.records || afterRevisions.length !== verification.recordCounts.revisions ||
          afterJournal.length < verification.recordCounts.journal ||
          afterSnapshots.length < existingSnapshots.length + verification.recordCounts.snapshots ||
          canonical(sortBy(afterRecords, item => item.id)) !== canonical(sortBy(backup.payload.records, item => item.id)) ||
          canonical(sortBy(afterRevisions, item => item.id + "@" + item.revision)) !== canonical(sortBy(backup.payload.revisions, item => item.id + "@" + item.revision)) ||
          canonical(sortBy(restoredSourceJournal, item => item.id)) !== canonical(sortBy(backup.payload.journal, item => item.id))) {
        throw new Error("Restored data failed read-back verification.");
      }
      return { restored: true, preRestoreSnapshotId: preRestoreSnapshot.id, counts: { records: afterRecords.length, revisions: afterRevisions.length, journal: afterJournal.length, snapshots: afterSnapshots.length } };
    }
    return {
      meta: clone(meta), putRecord, putRecords, saveWorkspace, createSnapshot, exportBackup, verifyBackup, restoreBackup, restoreSnapshot,
      getRecord,
      getRecords: () => readAll("records"), getRevisions: () => readAll("revisions"),
      getJournal: () => readAll("journal"), getSnapshots: () => readAll("snapshots"),
      close() { if (!closed) { closed = true; db.close(); } }
    };
  }
  root.GenesisGOS001BStorage = { open, canonicalize: canonical, constants: { DB_NAME, DB_VERSION, LEGACY_DB, LEGACY_STORE, LEGACY_KEY, MAX_BACKUP_BYTES } };
})(globalThis);
