import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(__dirname, '.env'),
});

dotenv.config();

const ci = Boolean(process.env.CI);

const configuredWorkers = Number.parseInt(
  process.env.PLAYWRIGHT_WORKERS ?? '1',
  10,
);

const workers =
  ci || !Number.isInteger(configuredWorkers) || configuredWorkers < 1
    ? 1
    : configuredWorkers;

export default defineConfig({
  testDir: './tests',

  // Tests can be scheduled in parallel, subject to the worker limit.
  fullyParallel: true,

  forbidOnly: ci,

  // Retry failures in CI; keep local failures visible on the first attempt.
  retries: ci ? 2 : 0,

  // SQLite-backed local tests default to one worker.
  // CI is also restricted to one worker.
  workers,

  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'http://127.0.0.1:5173',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'smoke',
      testMatch: /(homepage|backend)\.smoke\.spec\.ts$/,
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/crm.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/crm.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/crm.json',
      },
      dependencies: ['setup'],
    },
  ],
});
