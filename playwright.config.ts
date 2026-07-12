import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:3000",
    headless: true,
    trace: "on-first-retry",
  },
  /* Test the production build, not `next dev`. The dev server compiles routes
     on demand, and with several browser projects hitting it in parallel those
     stalls surfaced as assertion timeouts that looked like real UI bugs.
     A local `pnpm dev` is still reused when one is already running. */
  webServer: {
    command: "pnpm build && pnpm start",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 180_000,
  },
  /* WebKit (and therefore mobile-safari) needs system libraries that only root
     can install: `sudo pnpm exec playwright install-deps webkit`. Add
     { name: "webkit", use: { ...devices["Desktop Safari"] } } and
     { name: "mobile-safari", use: { ...devices["iPhone 13"] } } once that is
     done — the suite passes on them, they just cannot launch here. */
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    /* Most traffic to a perumahan landing page is mobile — exercise a real
       mobile engine, not just a resized desktop viewport. */
    { name: "mobile-chrome", use: { ...devices["Pixel 5"] } },
  ],
});
