import { test as setup, expect } from '@playwright/test';
import { env } from 'node:process';
import fs from 'node:fs';
import path from 'node:path';

import { LoginPage } from '../../pages/LoginPage';

const authFile = 'playwright/.auth/crm.json';

function requireCrmCredentials(): {
  username: string;
  password: string;
} {
  const username = env.CRM_USERNAME;
  const password = env.CRM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CRM_USERNAME and CRM_PASSWORD environment variables are required for authenticated CRM tests.',
    );
  }

  return { username, password };
}

setup('authenticate CRM user', async ({ page }) => {
  const { username, password } = requireCrmCredentials();

  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/crm(?:#.*)?$/);

  await expect(
    page.getByRole('heading', {
      name: 'CRM Dashboard',
    }),
  ).toBeVisible();

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  await page.context().storageState({
    path: authFile,
  });
});
