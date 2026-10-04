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

test.describe('CRM Lead Details', () => {
  test('user can open a lead and view its details', async ({ page }) => {
    // ---------------------------------------------------------
    // STEP 1 — LOGIN
    // ---------------------------------------------------------

    await loginToCrm(page);

    const dashboard = new DashboardPage(page);

    await dashboard.expectLoaded();

    // ---------------------------------------------------------
    // STEP 2 — OPEN LEAD PIPELINE
    // ---------------------------------------------------------

    await dashboard.viewAllLeadsButton.click();

    const leadPipeline = page.locator('#lead-pipeline');

    await expect(leadPipeline).toBeVisible();

    const leadRows = leadPipeline.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();

    // ---------------------------------------------------------
    // STEP 3 — OPEN FIRST LEAD
    // ---------------------------------------------------------

    const firstLead = leadRows.first();

    const leadName = (
      await firstLead.locator('td').first().locator('p').first().innerText()
    ).trim();

    const leadEmail = (
      await firstLead.locator('td').first().locator('p').nth(1).innerText()
    ).trim();

    const leadCompany = (
      await firstLead.locator('td').nth(1).innerText()
    ).trim();

    expect(leadName).not.toBe('');
    expect(leadEmail).not.toBe('');

    await firstLead.click();

    // ---------------------------------------------------------
    // STEP 4 — VERIFY LEAD DETAILS PAGE
    // ---------------------------------------------------------

    await expect(page).toHaveURL(/\/crm\/leads\/\d+$/);

    await expect(
      page.getByRole('heading', { name: leadName, exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole('heading', { name: 'Contact Information' }),
    ).toBeVisible();

    const contactInformation = page
      .getByRole('heading', { name: 'Contact Information' })
      .locator('..');

    await expect(contactInformation).toContainText(leadName);
    await expect(contactInformation).toContainText(leadEmail);

    if (leadCompany && leadCompany !== '—') {
      await expect(contactInformation).toContainText(leadCompany);
    }

    // ---------------------------------------------------------
    // STEP 5 — VERIFY LEAD INTELLIGENCE
    // ---------------------------------------------------------

    await expect(
      page.getByRole('heading', { name: 'Lead Intelligence' }),
    ).toBeVisible();

    const leadIntelligence = page
      .getByRole('heading', { name: 'Lead Intelligence' })
      .locator('..');

    await expect(leadIntelligence).toContainText('Lead Score');
    await expect(leadIntelligence).toContainText('Temperature');
    await expect(leadIntelligence).toContainText('Category');
    await expect(leadIntelligence).toContainText('Status');

    // ---------------------------------------------------------
    // STEP 6 — VERIFY QUALIFICATION ANSWERS
    // ---------------------------------------------------------

    await expect(
      page.getByRole('heading', { name: 'Qualification Answers' }),
    ).toBeVisible();

    const qualificationAnswers = page
      .getByRole('heading', { name: 'Qualification Answers' })
      .locator('..');

    await expect(qualificationAnswers).toContainText('Service');
    await expect(qualificationAnswers).toContainText('System Type');
    await expect(qualificationAnswers).toContainText('Company Size');
    await expect(qualificationAnswers).toContainText('System Maturity');
    await expect(qualificationAnswers).toContainText('Timeline');
    await expect(qualificationAnswers).toContainText('Budget');

    // ---------------------------------------------------------
    // STEP 7 — VERIFY BIGGEST CHALLENGE
    // ---------------------------------------------------------

    await expect(
      qualificationAnswers.getByText('Biggest Challenge', {
        exact: true,
      }),
    ).toBeVisible();
  });
});
