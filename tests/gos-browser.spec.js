const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/index.html");
  await page.evaluate(() => new Promise((resolve, reject) => {
    const req = indexedDB.deleteDatabase("GenesisGOS001A");
    req.onsuccess = resolve;
    req.onerror = () => reject(req.error);
    req.onblocked = resolve;
  }));
  await page.reload();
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
  expect(download.suggestedFilename()).toContain("genesis-gos-001a-backup.json");

  const state = await page.evaluate(() => new Promise((resolve, reject) => {
    const req = indexedDB.open("GenesisGOS001A", 1);
    req.onsuccess = () => {
      const db = req.result;
      const get = db.transaction("workspace", "readonly").objectStore("workspace").get("gos001a_workspace_v1");
      get.onsuccess = () => resolve(get.result);
      get.onerror = () => reject(get.error);
    };
    req.onerror = () => reject(req.error);
  }));
  const backup = { format: "GOS-001A backup", version: 1, exportedAt: new Date().toISOString(), state };
  await page.evaluate(() => indexedDB.deleteDatabase("GenesisGOS001A"));
  await page.reload();
  await page.getByRole("button", { name: "Backup & Help" }).click();
  page.once("dialog", dialog => dialog.accept());
  await page.locator("#importFile").setInputFiles({
    name: "gos-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup))
  });
  await expect(page.locator("#backupMessage")).toContainText("restored");
  await page.getByRole("button", { name: "My Mission" }).click();
  await expect(page.locator("#missionName")).toHaveText("Backup mission");
});

test("offline app shell reopens after first secure-origin load", async ({ page, context }) => {
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: /From first spark/i })).toBeVisible();
  await expect(page.locator("#network")).toContainText("Offline");
});
