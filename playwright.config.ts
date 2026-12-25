import { defineConfig } from "@playwright/test";

const PORT = 3100;

// The installed Chrome, because the Chromium that comes with Playwright can't
// decode the MP4 videos. The tests run against the production build.
export default defineConfig({
  testDir: "tests/browser",
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    // A CI machine has no graphics card. This lets the processor draw the background.
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: { command: `npm start -- -p ${PORT}`, port: PORT, reuseExistingServer: false },
});
