import { test, expect } from '../../../fixtures/fixtures';

import {
  validLeadPayload,
  uniqueTestId,
  uniqueEmail,
} from '../../../api/testData';

test.describe('CRM Lead Status', () => {
  test('user can update a lead status and verify the change persists', async ({
    page,
    api,
  }) => {
    // ---------------------------------------------------------
    // STEP 1 — CREATE AN ISOLATED TEST LEAD
    // ---------------------------------------------------------

    const payload = {
      ...validLeadPayload(),
      name: uniqueTestId('status-lead'),
      email: uniqueEmail('status-lead'),
    };

    const createResponse = await api.createLead(payload);

    expect(createResponse.status()).toBe(201);

    const createBody = await createResponse.json();
    const lead = createBody.lead;

    expect(lead).toBeDefined();

    const leadName = lead.name;
    const targetStatus = lead.status === 'qualified' ? 'new' : 'qualified';
    const targetStatusLabel =
      targetStatus === 'qualified' ? 'Qualified' : 'New';

    // ---------------------------------------------------------
    // STEP 2 — OPEN THE LEAD DETAIL PAGE
    // ---------------------------------------------------------

    await page.goto(`/crm/leads/${lead.id}`);

    await expect(
      page.getByRole('heading', { name: leadName, exact: true }),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 3 — OPEN ACTIVITY TAB
    // ---------------------------------------------------------

    await page.getByRole('button', { name: 'Activity', exact: true }).click();

    await expect(
      page.getByRole('heading', { name: 'Status Workflow', exact: true }),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 4 — VERIFY STATUS CONTROLS
    // ---------------------------------------------------------

    const statusSelect = page.getByRole('combobox', {
      name: 'Lead status',
    });

    await expect(statusSelect).toBeVisible();

    const updateStatusButton = page.getByRole('button', {
      name: 'Update Status',
      exact: true,
    });

    await expect(updateStatusButton).toBeVisible();

    // ---------------------------------------------------------
    // STEP 5 — CHANGE STATUS
    // ---------------------------------------------------------

    await statusSelect.selectOption(targetStatus);

    await expect(updateStatusButton).toBeEnabled();

    await updateStatusButton.click();

    // ---------------------------------------------------------
    // STEP 6 — VERIFY UPDATE SUCCESS
    // ---------------------------------------------------------

    await expect(
      page.getByText('Status updated successfully.', { exact: true }),
    ).toBeVisible();

    await expect(
      page.getByText(targetStatusLabel, { exact: true }).first(),
    ).toBeVisible();

    // ---------------------------------------------------------
    // STEP 7 — VERIFY STATUS HISTORY
    // ---------------------------------------------------------

    await expect(
      page.getByRole('heading', { name: 'Status History', exact: true }),
    ).toBeVisible();

    await expect(page.locator('main')).toContainText(targetStatusLabel);

    // ---------------------------------------------------------
    // STEP 8 — RELOAD AND VERIFY PERSISTENCE
    // ---------------------------------------------------------

    await page.reload();

    await expect(
      page.getByRole('heading', { name: leadName, exact: true }),
    ).toBeVisible();

    await expect(
      page.getByText(targetStatusLabel, { exact: true }).first(),
    ).toBeVisible();
  });
});
