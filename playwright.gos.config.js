const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./tests",
  testMatch: ["gos-browser.spec.js", "gos-001b-storage.spec.js"],
  timeout: 30000,
  use: { baseURL: "http://127.0.0.1:4173/genesis-os/", browserName: "chromium", headless: true },
  webServer: {
    command: "python -m http.server 4173",
    url: "http://127.0.0.1:4173/genesis-os/",
    reuseExistingServer: !process.env.CI,
    timeout: 15000
  }
});
