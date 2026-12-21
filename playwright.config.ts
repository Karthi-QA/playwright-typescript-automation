import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 1,

  workers: process.env.CI ? 1 : undefined,

  reporter: "html",

  use: {
    baseURL: "https://jsonplaceholder.typicode.com",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "setup",
      testMatch: "**/auth/setup.ts",
    },

    {
      name: "chromium",
      testIgnore: [
        "**/auth/setup.ts",
        "**/dashboard.spec.ts",
        "**/tests/work/**",
      ],
      use: {
        ...devices["Desktop Chrome"],
        viewport: null,
        deviceScaleFactor: undefined,
        launchOptions: {
          args: ["--start-maximized"],
        },
      },
    },

    {
      name: "authenticated",
      testMatch: "**/dashboard.spec.ts",
      dependencies: ["setup"],
      use: {
        ...devices["Desktop Chrome"],
        viewport: null,
        deviceScaleFactor: undefined,
        launchOptions: {
          args: ["--start-maximized"],
        },
        storageState: "playwright/.auth/user.json",
      },
    },
  ],
});
