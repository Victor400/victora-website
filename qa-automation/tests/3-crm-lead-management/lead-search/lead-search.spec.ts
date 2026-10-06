import { test, expect } from '@playwright/test';

import { DashboardPage } from '../../../pages/DashboardPage';

test.describe('CRM Lead Search', () => {
  test('user can search for a lead by email and restore the lead list', async ({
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
    await dashboard.viewAllLeadsButton.click();

    const leadPipeline = page.locator('#lead-pipeline');

    await expect(leadPipeline).toBeVisible();

    const leadRows = leadPipeline.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();

    const originalLeadCount = await leadRows.count();

    expect(originalLeadCount).toBeGreaterThan(0);

    // ---------------------------------------------------------
    // STEP 2 — GET FIRST LEAD DETAILS
    // ---------------------------------------------------------

    const firstLead = leadRows.first();

    const leadName = (
      await firstLead.locator('td').first().locator('p').first().innerText()
    ).trim();

    const leadEmail = (
      await firstLead.locator('td').first().locator('p').nth(1).innerText()
    ).trim();

    expect(leadName).not.toBe('');
    expect(leadEmail).not.toBe('');

    // ---------------------------------------------------------
    // STEP 3 — SEARCH BY EMAIL
    // ---------------------------------------------------------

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

    // ---------------------------------------------------------
    // STEP 4 — CLEAR SEARCH AND RESTORE LEAD LIST
    // ---------------------------------------------------------

    await searchInput.fill('');

    await expect(searchInput).toHaveValue('');

    const restoredRows = leadPipeline.locator('tbody tr');

    await expect(restoredRows).toHaveCount(originalLeadCount);
  });
});
