import { defineConfig, devices } from '@playwright/test';

const ci = Boolean(
  (globalThis as { process?: { env?: { CI?: string } } }).process?.env?.CI,
);

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: ci,

  retries: ci ? 2 : 0,

  workers: ci ? 1 : undefined,

  reporter: 'html',

  use: {
    baseURL: 'http://127.0.0.1:5173',
    trace: 'on-first-retry',
  },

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

  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    cwd: '..',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !ci,
  },
});
