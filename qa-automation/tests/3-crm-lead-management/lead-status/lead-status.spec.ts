import { test, expect } from '@playwright/test';

import { DashboardPage } from '../../../pages/DashboardPage';

test.describe('CRM Lead Status', () => {
  test('user can update a lead status and verify the change persists', async ({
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
    // STEP 3 — OPEN FIRST LEAD
    // ---------------------------------------------------------

    const firstLead = leadRows.first();

    const leadName = (
      await firstLead.locator('td').first().locator('p').first().innerText()
    ).trim();

    expect(leadName).not.toBe('');

    await firstLead.click();

    await expect(page).toHaveURL(/\/crm\/leads\/\d+$/);

    await expect(
      page.getByRole('heading', { name: leadName, exact: true }),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 4 — OPEN ACTIVITY TAB
    // ---------------------------------------------------------

    await page.getByRole('button', { name: 'Activity', exact: true }).click();

    await expect(
      page.getByRole('heading', { name: 'Status Workflow', exact: true }),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 5 — VERIFY STATUS CONTROLS
    // ---------------------------------------------------------

    const statusSelect = page
      .locator('select')
      .filter({
        has: page.locator('option'),
      })
      .last();

    await expect(statusSelect).toBeVisible();

    const updateStatusButton = page.getByRole('button', {
      name: 'Update Status',
      exact: true,
    });

    await expect(updateStatusButton).toBeVisible();

    // ---------------------------------------------------------
    // STEP 6 — CHANGE STATUS
    // ---------------------------------------------------------

    await statusSelect.selectOption('qualified');

    await updateStatusButton.click();

    // ---------------------------------------------------------
    // STEP 7 — VERIFY UPDATE SUCCESS
    // ---------------------------------------------------------

    await expect(
      page.getByText('Status updated successfully.', { exact: true }),
    ).toBeVisible();

    await expect(
      page.getByText('Qualified', { exact: true }).first(),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 8 — VERIFY STATUS HISTORY
    // ---------------------------------------------------------

    await expect(
      page.getByRole('heading', { name: 'Status History', exact: true }),
    ).toBeVisible();

    await expect(page.locator('main')).toContainText('Qualified');

    // ---------------------------------------------------------
    // STEP 9 — RELOAD AND VERIFY PERSISTENCE
    // ---------------------------------------------------------

    await page.reload();

    await expect(
      page.getByRole('heading', { name: leadName, exact: true }),
    ).toBeVisible();

    await expect(
      page.getByText('Qualified', { exact: true }).first(),
    ).toBeVisible();
  });
});
