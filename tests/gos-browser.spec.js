const { test, expect } = require("@playwright/test");
const { AxeBuilder } = require("@axe-core/playwright");

test.beforeEach(async ({ page }) => {
  await page.goto("index.html");
});

test("creates and restores a local recovery point through the interface", async ({ page }) => {
  await expect(page.locator("#saveStatus")).toContainText("Saved locally");
  await page.locator('[data-view="recovery"]').click();
  await page.getByRole("button", { name: "Create recovery snapshot" }).click();
  await expect(page.locator("#backupMessage")).toContainText("Recovery snapshot created");
  await expect(page.locator("#snapshotSelect option")).toHaveCount(2);
  const snapshotId = await page.locator("#snapshotSelect").inputValue();
  expect(snapshotId).toBeTruthy();
  await page.locator('[data-view="preferences"]').click();
  await page.locator("#pace").selectOption("focused");
  await page.getByRole("button", { name: "Save my preferences" }).click();
  await expect(page.locator("#saveStatus")).toContainText("Saved locally");
  await page.locator('[data-view="recovery"]').click();
  await page.locator("#snapshotSelect").selectOption(snapshotId);
  await page.getByRole("button", { name: "Restore selected snapshot" }).click();
  page.once("dialog", dialog => dialog.accept());
  await expect(page.locator("#backupMessage")).toContainText("Recovery point restored");
  await page.locator('[data-view="preferences"]').click();
  await expect(page.locator("#pace")).toHaveValue("steady");
});

test("creates a mission, adapts preferences, tracks tasks, and resumes after reload", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "QA synthetic mission" : "A tested sample deliverable");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  await expect(page.locator("#missionName")).toHaveText("QA synthetic mission");
  await expect(page.locator("#taskCount")).toHaveText("0/6");
  await page.getByRole("button", { name: "How I Work" }).click();
  await page.locator("#guidance").selectOption("guided");
  await page.locator("#pace").selectOption("gentle");
  await page.locator("#interfaceMode").selectOption("simple");
  await page.getByRole("button", { name: "Save my preferences" }).click();
  await expect(page.locator("body")).toHaveClass(/simple/);
  await page.getByRole("button", { name: "My Mission" }).click();
  await page.locator('[data-status]').first().selectOption("verified");
  await expect(page.locator("#taskCount")).toHaveText("1/6");
  await page.getByRole("button", { name: "Pause mission" }).click();
  await expect(page.locator("#missionState")).toHaveText("Paused");
  await page.reload();
  await expect(page.locator("#missionName")).toHaveText("QA synthetic mission");
  await expect(page.locator("#taskCount")).toHaveText("1/6");
  await expect(page.locator("#missionState")).toHaveText("Paused");
  await expect(page.locator("#modeSummary")).toContainText("guided");
});

test("captures an idea without replacing the active mission", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "Keep this mission" : "A completed sample");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  await page.getByRole("button", { name: "Idea Inbox" }).click();
  await page.locator("#ideaText").fill("Future hardware research");
  await page.locator("#ideaNote").fill("Keep for later.");
  await page.getByRole("button", { name: "Save to idea inbox" }).click();
  await expect(page.locator("#ideaList")).toContainText("Future hardware research");
  await page.getByRole("button", { name: "My Mission" }).click();
  await expect(page.locator("#missionName")).toHaveText("Keep this mission");
  await expect(page.locator("#ideaCount")).toHaveText("1");
});

test("exports and validates a backup before restoring", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "Backup mission" : "Backup goal");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  await page.getByRole("button", { name: "Backup & Help" }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export backup" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("genesis-gos-backup.json");

  const state = await page.evaluate(() => new Promise((resolve, reject) => {
    const req = indexedDB.open("GenesisGOS001B", 1);
    req.onsuccess = () => {
      const db = req.result;
      const get = db.transaction("records", "readonly").objectStore("records").get("workspace:main");
      get.onsuccess = () => { db.close(); resolve(get.result.content); };
      get.onerror = () => reject(get.error);
    };
    req.onerror = () => reject(req.error);
  }));
  const backup = { format: "GOS-001A backup", version: 1, exportedAt: new Date().toISOString(), state };
  const restoreContext = await page.context().browser().newContext();
  const restorePage = await restoreContext.newPage();
  await restorePage.goto("index.html");
  await restorePage.getByRole("button", { name: "Backup & Help" }).click();
  restorePage.once("dialog", dialog => dialog.accept());
  await restorePage.locator("#importFile").setInputFiles({
    name: "gos-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup))
  });
  await expect(restorePage.locator("#backupMessage")).toContainText("restore completed");
  await restorePage.getByRole("button", { name: "My Mission" }).click();
  await expect(restorePage.locator("#missionName")).toHaveText("Backup mission");
  await restoreContext.close();
});

test("offline app shell reopens after first secure-origin load", async ({ page, context }) => {
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: /From first spark/i })).toBeVisible();
  await expect(page.locator("#network")).toContainText("Offline");
});

test("rejects malformed, oversized, and structurally invalid backups without replacing current work", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "Preservation test mission" : "Keep this mission safe");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  await page.getByRole("button", { name: "Backup & Help" }).click();

  await page.locator("#importFile").setInputFiles({
    name: "malformed.json",
    mimeType: "application/json",
    buffer: Buffer.from("{ definitely not valid JSON")
  });
  await expect(page.locator("#backupMessage")).toContainText("Import rejected");
  await expect(page.locator("#missionName")).toHaveText("Preservation test mission");

  await page.locator("#importFile").setInputFiles({
    name: "oversized.json",
    mimeType: "application/json",
    buffer: Buffer.alloc(2 * 1024 * 1024 + 1, 65)
  });
  await expect(page.locator("#backupMessage")).toContainText("2 MB limit");
  await expect(page.locator("#missionName")).toHaveText("Preservation test mission");

  const invalidBackup = {
    format: "GOS-001A backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    state: {
      schema: "gos001a.v1",
      profile: {
        guidance: "unknown",
        pace: "steady",
        interfaceMode: "adaptive",
        textSize: "normal",
        contrastMode: "normal",
        motionMode: "system"
      },
      projects: [],
      ideas: [],
      events: [],
      activeProjectId: null
    }
  };
  await page.locator("#importFile").setInputFiles({
    name: "invalid-preference.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(invalidBackup))
  });
  await expect(page.locator("#backupMessage")).toContainText("Invalid preference");
  await expect(page.locator("#missionName")).toHaveText("Preservation test mission");
});

test("restores the last durable workspace when a local write fails", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "Storage failure preservation mission" : "Keep prior data");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  await expect(page.locator("#missionName")).toHaveText("Storage failure preservation mission");
  await expect(page.locator('[data-status]').first()).toBeVisible();
  await page.evaluate(() => {
    const originalPut = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      if (window.__failNextWorkspaceWrite && this.transaction.mode === "readwrite") {
        window.__failNextWorkspaceWrite = false;
        throw new DOMException("Synthetic storage quota failure", "QuotaExceededError");
      }
      return originalPut.apply(this, args);
    };
    window.__failNextWorkspaceWrite = true;
  });
  await page.locator('[data-status]').first().selectOption("doing");
  await expect(page.locator("#saveStatus")).toContainText("prior durable revision retained");
  await expect(page.locator('[data-status]').first()).toHaveValue("ready");
  await expect(page.locator("#missionName")).toHaveText("Storage failure preservation mission");
  await page.reload();
  await expect(page.locator("#missionName")).toHaveText("Storage failure preservation mission");
  await expect(page.locator('[data-status]').first()).toHaveValue("ready");
});

test("runs automated accessibility checks across primary views", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "Accessibility sample mission" : "A clear tested outcome");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  const views = ["home", "projects", "inbox", "preferences", "recovery"];
  for (const view of views) {
    if (view !== "home") await page.getByRole("button", { name: view === "projects" ? "Projects" : view === "inbox" ? "Idea Inbox" : view === "preferences" ? "How I Work" : "Backup & Help" }).click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations, `Accessibility violations in ${view}: ${JSON.stringify(results.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) }))) }`).toEqual([]);
  }
});

test("keeps the main views usable at a narrow mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  const buttons = ["Projects", "Idea Inbox", "How I Work", "Backup & Help"];
  for (const name of buttons) {
    await page.getByRole("button", { name }).click();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content, `Horizontal overflow in view ${name}: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("keyboard users can reach the skip link and primary navigation", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator('[data-view="home"]')).toBeFocused();
});

test("degrades safely when browser storage is unavailable", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", { value: undefined, configurable: true });
  });
  await page.goto("index.html");
  await expect(page.locator("#saveStatus")).toContainText("Local storage unavailable");
  await expect(page.locator("#saveStatus")).toContainText("will not persist");
  await context.close();
});

test("does not overwrite an unreadable GOS-001B workspace during startup", async ({ page }) => {
  await expect(page.locator("#saveStatus")).toContainText("Saved locally");
  await page.evaluate(() => new Promise((resolve, reject) => {
    const req = indexedDB.open("GenesisGOS001B", 1);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction("records", "readwrite");
      tx.objectStore("records").put({ id: "workspace:main", recordType: "workspace", revision: 1, content: { schema: "unexpected.corrupt.schema" } }, "workspace:main");
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => reject(tx.error);
    };
    req.onerror = () => reject(req.error);
  }));
  await page.reload();
  await expect(page.locator("#saveStatus")).toContainText("Local storage unavailable");
  const saved = await page.evaluate(() => new Promise((resolve, reject) => {
    const req = indexedDB.open("GenesisGOS001B", 1);
    req.onsuccess = () => {
      const db = req.result;
      const get = db.transaction("records", "readonly").objectStore("records").get("workspace:main");
      get.onsuccess = () => { db.close(); resolve(get.result); };
      get.onerror = () => reject(get.error);
    };
    req.onerror = () => reject(req.error);
  }));
  expect(saved.content.schema).toBe("unexpected.corrupt.schema");
});

test("does not initialize over existing records when workspace metadata is missing", async ({ page }) => {
  await expect(page.locator("#saveStatus")).toContainText("Saved locally");
  await page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open("GenesisGOS001B", 1);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("meta", "readwrite");
      tx.objectStore("meta").delete("workspace");
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => reject(tx.error);
    };
    request.onerror = () => reject(request.error);
  }));
  await page.reload();
  await expect(page.locator("#saveStatus")).toContainText("Local storage unavailable");
  const record = await page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open("GenesisGOS001B", 1);
    request.onsuccess = () => {
      const db = request.result;
      const get = db.transaction("records", "readonly").objectStore("records").get("workspace:main");
      get.onsuccess = () => { db.close(); resolve(get.result); };
      get.onerror = () => reject(get.error);
    };
    request.onerror = () => reject(request.error);
  }));
  expect(record).toBeTruthy();
  expect(record.content.schema).toBe("gos001a.v1");
});

test("does not recreate a missing workspace record over existing history", async ({ page }) => {
  await expect(page.locator("#saveStatus")).toContainText("Saved locally");
  await page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open("GenesisGOS001B", 1);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("records", "readwrite");
      tx.objectStore("records").delete("workspace:main");
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => reject(tx.error);
    };
    request.onerror = () => reject(request.error);
  }));
  await page.reload();
  await expect(page.locator("#saveStatus")).toContainText("Local storage unavailable");
  const state = await page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open("GenesisGOS001B", 1);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction(["records", "revisions"], "readonly");
      const recordRequest = tx.objectStore("records").get("workspace:main");
      const revisionRequest = tx.objectStore("revisions").count();
      tx.oncomplete = () => { db.close(); resolve({ record: recordRequest.result, revisions: revisionRequest.result }); };
      tx.onerror = () => reject(tx.error);
    };
    request.onerror = () => reject(request.error);
  }));
  expect(state.record).toBeUndefined();
  expect(state.revisions).toBeGreaterThan(0);
});

test("restores the last durable workspace when a write transaction is interrupted", async ({ page }) => {
  let promptIndex = 0;
  page.on("dialog", dialog => {
    if (dialog.type() === "prompt") {
      promptIndex += 1;
      dialog.accept(promptIndex === 1 ? "Interrupted transaction mission" : "Keep saved work");
    } else dialog.accept();
  });
  await page.getByRole("button", { name: "Start a mission" }).click();
  await expect(page.locator("#missionName")).toHaveText("Interrupted transaction mission");
  await expect(page.locator('[data-status]').first()).toBeVisible();
  await page.evaluate(() => {
    const originalPut = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      if (window.__abortNextWorkspaceWrite && this.transaction.mode === "readwrite") {
        window.__abortNextWorkspaceWrite = false;
        const transaction = this.transaction;
        const request = originalPut.apply(this, args);
        transaction.abort();
        return request;
      }
      return originalPut.apply(this, args);
    };
    window.__abortNextWorkspaceWrite = true;
  });
  await page.locator('[data-status]').first().selectOption("doing");
  await expect(page.locator("#saveStatus")).toContainText("prior durable revision retained");
  await expect(page.locator('[data-status]').first()).toHaveValue("ready");
  await page.reload();
  await expect(page.locator("#missionName")).toHaveText("Interrupted transaction mission");
  await expect(page.locator('[data-status]').first()).toHaveValue("ready");
});

