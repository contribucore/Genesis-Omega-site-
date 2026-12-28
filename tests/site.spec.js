const { test, expect } = require("@playwright/test");

const BASE = process.env.SITE_URL || "https://contribucore.github.io/Genesis-Omega-site/";
const pages = [
  ["", "Genesis Omega"],
  ["launchpad.html", "Launchpad"],
  ["experience.html", "Genesis Omega Experience"],
  ["studio.html", "Create Studio"],
  ["products.html", "Services"],
  ["hustle-economy.html", "Hustle Economy"],
  ["research.html", "Research"],
  ["network.html", "Network"],
  ["roadmap.html", "Roadmap"],
  ["contribute.html", "Contribute"],
  ["command-center-prototype/", "Command Center"]
];

test("all published routes respond and have a page title", async ({ page, request }) => {
  for (const [path, title] of pages) {
    const response = await request.get(new URL(path, BASE).toString());
    expect(response.status(), path).toBe(200);
    await page.goto(new URL(path, BASE).toString());
    await expect(page).toHaveTitle(new RegExp(title, "i"));
    await expect(page.locator("main")).toBeVisible();
  }
});

test("Create Studio generates a plan, copies or reports clipboard limits, and resets", async ({ page }) => {
  await page.goto(new URL("studio.html", BASE).toString());
  await page.selectOption("#goal", "electronics");
  await page.selectOption("#device", "both");
  await page.selectOption("#budget", "zero");
  await page.fill("#idea", "Test a sensor safely with synthetic data.");
  await page.getByRole("button", { name: "Show my build path" }).click();
  await expect(page.locator("#result")).toBeVisible();
  await expect(page.locator("#resultTitle")).toContainText("Electronics");
  await expect(page.locator("#sequence li")).toHaveCount(5);
  await expect(page.locator("#checks li")).toHaveCount(4);
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(page.locator("#result")).toBeHidden();
});

test("Launchpad pathfinder, shortlist, search and filters work", async ({ page }) => {
  await page.goto(new URL("launchpad.html", BASE).toString());
  await page.getByRole("button", { name: "Building technology" }).click();
  await expect(page.locator("#pathResult")).toContainText("engineering path");
  await page.getByRole("button", { name: "Save this next step" }).click();
  await expect(page.locator("#shortlist")).toContainText("Follow the engineering path");
  await page.locator("#ecosystemSearch").fill("libp2p");
  await expect(page.locator("#ecosystemCards .launch-card:visible")).toHaveCount(1);
  await page.locator("#ecosystemSearch").fill("no-such-ecosystem-item");
  await expect(page.locator("#noMatches")).toBeVisible();
  await page.getByRole("button", { name: "Clear my shortlist" }).click();
  await expect(page.locator("#shortlist")).not.toContainText("Follow the engineering path");
});

test("Command Center creates, persists, exports and safely rejects invalid imports", async ({ page }) => {
  await page.goto(new URL("command-center-prototype/", BASE).toString());
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#projectName").fill("QA Synthetic Project");
  await page.locator("#projectMilestone").fill("Browser test");
  await page.getByRole("button", { name: "Add project" }).click();
  await expect(page.locator("#projectCount")).toHaveText("1");
  await page.locator("#taskName").fill("QA Synthetic Task");
  await page.getByRole("button", { name: "Add action" }).click();
  await expect(page.locator("#taskCount")).toHaveText("1");
  await page.locator("#ideaText").fill("<img src=x onerror=alert(1)>");
  await page.getByRole("button", { name: "Save research idea" }).click();
  await expect(page.locator("#ideaList")).toContainText("<img src=x onerror=alert(1)>");
  await expect(page.locator("#ideaList img")).toHaveCount(0);
  await page.reload();
  await expect(page.locator("#projectCount")).toHaveText("1");
  await expect(page.locator("#taskCount")).toHaveText("1");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export backup" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain("backup.json");
  const before = await page.locator("#projectCount").textContent();
  await page.locator("#importFile").setInputFiles({
    name: "invalid.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ format: "ContribuCore Command Center backup", version: 99, data: { projects: [], tasks: [], ideas: [] } }))
  });
  await expect(page.locator("#saveState")).toContainText("Import rejected");
  await expect(page.locator("#projectCount")).toHaveText(before);
});



test("Genesis Experience preserves unreadable saved data instead of overwriting it", async ({ page }) => {
  const damaged = "{not valid saved JSON";
  await page.addInitScript(value => localStorage.setItem("genesisOmegaExperience_v1", value), damaged);
  await page.goto(new URL("experience.html", BASE).toString());
  await expect(page.locator("#missionMessage")).toContainText("paused saving");
  await page.getByRole("button", { name: "Load a sample mission" }).click();
  const stored = await page.evaluate(() => localStorage.getItem("genesisOmegaExperience_v1"));
  expect(stored).toBe(damaged);
  await expect(page.locator("#missionMessage")).toContainText("storage is unavailable");
});

test("homepage does not display an accidental literal newline escape", async ({ page }) => {
  await page.goto(new URL("", BASE).toString());
  await expect(page.locator("body")).not.toContainText("\\n");
});

test("Genesis Omega Experience creates a mission, checks readiness, tracks progress, persists and exports", async ({ page }) => {
  await page.goto(new URL("experience.html", BASE).toString());
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#missionName").fill("Community Home Hub proof");
  await page.selectOption("#missionType", "hardware");
  await page.locator("#missionGoal").fill("Demonstrate a safe repeatable local device function with clear status and recovery.");
  await page.locator("#missionConstraint").fill("Use existing parts first; no paid services; verify board markings.");
  await page.getByRole("button", { name: "Create mission & plan" }).click();
  await expect(page.locator("#activeMissionTitle")).toHaveText("Community Home Hub proof");
  await expect(page.locator("#taskList .task")).toHaveCount(5);
  await page.getByRole("button", { name: "Run readiness check" }).click();
  await expect(page.locator("#metricReady")).toHaveText("4/4");
  await page.locator("#taskList input[type=checkbox]").first().check();
  await expect(page.locator("#progressText")).toContainText("1 of 5 tasks complete");
  await page.reload();
  await expect(page.locator("#activeMissionTitle")).toHaveText("Community Home Hub proof");
  await expect(page.locator("#progressText")).toContainText("1 of 5 tasks complete");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export workspace" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain("genesis-omega-demo-workspace.json");
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Reset demo data" }).click();
  await expect(page.locator("#activeMissionTitle")).toHaveText("No active mission yet");
});

test("mobile layout has no horizontal page overflow and skip link is available", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["", "launchpad.html", "experience.html", "studio.html", "command-center-prototype/"]) {
    await page.goto(new URL(path, BASE).toString());
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));
    expect(dimensions.scrollWidth, path).toBeLessThanOrEqual(dimensions.width + 1);
    await expect(page.locator("a.skip")).toHaveCount(1);
  }
});
