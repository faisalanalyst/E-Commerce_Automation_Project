import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './project/tests',

  /* 🔥 Parallel Execution */
  fullyParallel: true,

  /* 👇 Workers control */
  workers: process.env.CI ? 2 : 4, 
  // CI → 2 workers
  // Local → auto (based on CPU)

  /* ⏱ Timeout */
  timeout: 30 * 1000,

  /* 🔁 Retry failed tests */
  retries: process.env.CI ? 2 : 0,

  /* 📊 Reporter */
  reporter: [
    ['html'],
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }]
  ],

  /* 🌐 Global test settings */
  use: {
    baseURL: 'https://www.saucedemo.com',

    headless: false, // set true in CI
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',

    actionTimeout: 10 * 1000,
  },

  /* 🌍 Multi-browser execution */
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});