import { test, expect } from '@playwright/test';

import { DashboardPage } from '../../../pages/DashboardPage';

test.describe('CRM Lead Score', () => {
  test('user can view a lead score in the pipeline and lead details', async ({
    page,
  }) => {
    // ---------------------------------------------------------
    // STEP 1 — ACCESS CRM
    // ---------------------------------------------------------
    // Authentication is provided by auth.setup.ts through
    // playwright/.auth/crm.json.

    await page.goto('/crm');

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
      page.getByRole('heading', {
        name: 'Lead Intelligence',
        exact: true,
      }),
    ).toBeVisible();

    const leadIntelligence = page
      .getByRole('heading', {
        name: 'Lead Intelligence',
        exact: true,
      })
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
