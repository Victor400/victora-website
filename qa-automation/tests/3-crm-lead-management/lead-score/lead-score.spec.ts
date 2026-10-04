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

test.describe('CRM Lead Score', () => {
  test('user can view a lead score in the pipeline and lead details', async ({
    page,
  }) => {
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
    // STEP 3 — READ LEAD SCORE FROM PIPELINE
    // ---------------------------------------------------------

    const firstLead = leadRows.first();

    const leadName = (
      await firstLead.locator('td').first().locator('p').first().innerText()
    ).trim();

    const scoreCell = firstLead.locator('td').nth(3);

    const scoreCellText = (await scoreCell.innerText()).trim();

    const leadScoreMatch = scoreCellText.match(/\b\d+\b/);

    expect(leadScoreMatch).not.toBeNull();

    const leadScoreText = leadScoreMatch![0];

    expect(leadName).not.toBe('');
    expect(leadScoreText).not.toBe('');

    // The CRM lead score should be represented as a numeric value.
    expect(leadScoreText).toMatch(/^\d+$/);

    const pipelineScore = Number(leadScoreText);

    expect(pipelineScore).toBeGreaterThanOrEqual(0);
    expect(pipelineScore).toBeLessThanOrEqual(100);

    // ---------------------------------------------------------
    // STEP 4 — OPEN LEAD DETAILS
    // ---------------------------------------------------------

    await firstLead.click();

    await expect(page).toHaveURL(/\/crm\/leads\/\d+$/);

    await expect(
      page.getByRole('heading', { name: leadName, exact: true }),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 5 — VERIFY LEAD INTELLIGENCE
    // ---------------------------------------------------------

    await expect(
      page.getByRole('heading', { name: 'Lead Intelligence', exact: true }),
    ).toBeVisible();

    const leadIntelligence = page
      .getByRole('heading', { name: 'Lead Intelligence', exact: true })
      .locator('..');

    await expect(leadIntelligence).toContainText('Lead Score');

    // ---------------------------------------------------------
    // STEP 6 — VERIFY SAME SCORE ON DETAILS PAGE
    // ---------------------------------------------------------

    const leadScoreRow = leadIntelligence
      .getByText('Lead Score', { exact: true })
      .locator('..');

    await expect(leadScoreRow).toContainText(String(pipelineScore));

    // ---------------------------------------------------------
    // STEP 7 — VERIFY SCORE IS WITHIN VALID RANGE
    // ---------------------------------------------------------

    expect(pipelineScore).toBeGreaterThanOrEqual(0);
    expect(pipelineScore).toBeLessThanOrEqual(100);
  });
});
