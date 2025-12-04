// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const testConfig = require("./config/testConfig");
// import dotenv from 'dotenv';
// dotenv.config({
//   path: process.env.ENV_NAME ? `./Env-files/.env.${process.env.ENV_NAME}`:`./Env-files/.env.dev`
// })
module.exports = defineConfig({
  testDir: './tests',
 // retries: 2,

  /* Run tests in parallel */
  fullyParallel: true,

  /* Global timeout */
  timeout: 30 * 1000,

  expect: {
    timeout: 6000,
  },

  /* Avoid test.only in CI */
  forbidOnly: !!process.env.CI,

  /* Retries */
  retries: process.env.CI ? 2 : 0,

  /* Workers */
  workers: process.env.CI ? 1 : undefined,

  /* Reporters */
  reporter: [
    ['html', { open: 'never' }], 
    // ['allure-playwright']  // Uncomment if you use Allure
  ],
//globalSetup: require.resolve('./tests/api/SetUplogin.js'),
  /* Shared use options */
  use: {
    baseURL: process.env.BASE_URL || 'https://example.com',
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
    //storageState: 'storageState.json',
    //globalSetup: './utils/authSetup.js',

  },
  

  /* Browser projects */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Dev server (optional) */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
