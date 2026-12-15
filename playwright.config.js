import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    baseURL: 'http://127.0.0.1:5173',

    trace: 'on-first-retry',

    headless: false,

    viewport: null,

    launchOptions: {
      args: ['--start-maximized']
    }
  },

  projects: [
    {
      name: 'Google Chrome',

      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        viewport: null
      }
    }
  ],

  webServer: {
    command: process.env.CI
      ? 'npx vite preview --port 5173'
      : 'npx vite --port 5173',

    url: 'http://127.0.0.1:5173',

    reuseExistingServer: !process.env.CI
  }

});