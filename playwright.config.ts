import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import type { TestOptions } from "./fixtures/fixtures";

dotenv.config();

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig<TestOptions>({
  testDir: "./tests",
  // Keep Playwright's managed output directory separate from the Docker mount.
  outputDir: "/artifacts/test-results",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: 5,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 3 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ["list"],
    ["junit", { outputFile: "/artifacts/test-results/junit.xml" }],
    [
      "allure-playwright",
      {
        resultsDir: "/artifacts/allure-results",
        detail: true,
        suiteTitle: true,
      },
    ],
  ],
  timeout: 60 * 1000,

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: "https://dojo.upexgalaxy.com",
    // globalSetup 保存的 cookie / localStorage 会在每个测试的新 context 中恢复。
    storageState: ".auth/user.json",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "on",
    ApiBaseUrl: "https://conduit.bondaracademy.com",
    ApiUrl: "https://conduit-api.bondaracademy.com",
  },

  globalSetup: require.resolve("./fixtures/uiGlobalSetUp"),
  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    //{
    //name: 'firefox',
    // use: { ...devices['Desktop Firefox'] },
    //},

    //{
    // name: 'webkit',
    //use: { ...devices['Desktop Safari'] },
    //},

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
