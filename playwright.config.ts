import { defineConfig, devices } from "@playwright/test";
import {
  isVercelHost,
  vercelAutomationHeaders,
} from "./e2e/vercel-headers";

const isCI = Boolean(process.env.CI);
const baseURL =
  process.env.VERCEL_PREVIEW_URL ||
  process.env.BASE_URL ||
  "http://127.0.0.1:8080";

const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

if (isCI && isVercelHost(baseURL) && !bypassSecret) {
  throw new Error(
    "VERCEL_AUTOMATION_BYPASS_SECRET is required to test a protected Vercel preview",
  );
}

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 1 : undefined,
  reporter: isCI
    ? [
        ["github"],
        ["html", { open: "never" }],
        ["junit", { outputFile: "test-results/junit.xml" }],
      ]
    : [["list"], ["html"]],
  use: {
    baseURL,
    extraHTTPHeaders: vercelAutomationHeaders(bypassSecret),
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: isCI
    ? undefined
    : {
        command: "npm run dev",
        url: "http://127.0.0.1:8080",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
