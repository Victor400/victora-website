import { test, expect, type Page } from '@playwright/test';
import { env } from 'node:process';

import { DashboardPage } from '../../../pages/DashboardPage';

function requireCrmCredentials(): { username: string; password: string } {
  const username = env.CRM_USERNAME;
  const password = env.CRM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CRM_USERNAME and CRM_PASSWORD environment variables are required to run CRM tests.',
    );
  }

  return { username, password };
}

async function loginToCrm(page: Page) {
  const { username, password } = requireCrmCredentials();

  await page.goto('/login');

  await expect(page.getByRole('heading', { name: 'CRM Login' })).toBeVisible();

  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/crm(?:#.*)?$/);

  await expect(
    page.getByRole('heading', { name: 'CRM Dashboard' }),
  ).toBeVisible();
}

test.describe('CRM Lead Search', () => {
  test('user can search for a lead by email and restore the lead list', async ({
    page,
  }) => {
    await loginToCrm(page);

    const dashboard = new DashboardPage(page);

    await dashboard.expectLoaded();
    await dashboard.viewAllLeadsButton.click();

    const leadPipeline = page.locator('#lead-pipeline');

    await expect(leadPipeline).toBeVisible();

    const leadRows = leadPipeline.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();

    const originalLeadCount = await leadRows.count();

    expect(originalLeadCount).toBeGreaterThan(0);

    const firstLead = leadRows.first();

    const leadName = (
      await firstLead.locator('td').first().locator('p').first().innerText()
    ).trim();

    const leadEmail = (
      await firstLead.locator('td').first().locator('p').nth(1).innerText()
    ).trim();

    expect(leadName).not.toBe('');
    expect(leadEmail).not.toBe('');

    const searchInput = page.getByPlaceholder('Search name, email, company...');

    await expect(searchInput).toBeVisible();

    // Search using the unique email address.
    await searchInput.fill(leadEmail);

    await expect(searchInput).toHaveValue(leadEmail);

    const filteredRows = leadPipeline.locator('tbody tr');

    await expect(filteredRows).toHaveCount(1);

    const filteredLead = filteredRows.first();

    await expect(filteredLead).toContainText(leadName);
    await expect(filteredLead).toContainText(leadEmail);

    const filteredLeadName = (
      await filteredLead.locator('td').first().locator('p').first().innerText()
    ).trim();

    const filteredLeadEmail = (
      await filteredLead.locator('td').first().locator('p').nth(1).innerText()
    ).trim();

    expect(filteredLeadName).toBe(leadName);
    expect(filteredLeadEmail).toBe(leadEmail);

    // Clear the search and verify the full lead list is restored.
    await searchInput.fill('');

    await expect(searchInput).toHaveValue('');

    const restoredRows = leadPipeline.locator('tbody tr');

    await expect(restoredRows).toHaveCount(originalLeadCount);
  });
});
