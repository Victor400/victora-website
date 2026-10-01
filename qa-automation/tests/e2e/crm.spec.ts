import { test, expect, Page } from '@playwright/test';
import process from 'process';

// ============================================================
// CONFIGURATION AND HELPERS
// ============================================================

const API_BASE_URL = 'http://127.0.0.1:8000';

function requireCrmCredentials(): {
  username: string;
  password: string;
} {
  const username = process.env.CRM_USERNAME;
  const password = process.env.CRM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CRM_USERNAME and CRM_PASSWORD environment variables are required to run CRM tests.',
    );
  }

  return { username, password };
}

async function login(page: Page) {
  const { username, password } = requireCrmCredentials();

  await page.goto('/login');
  await expect(page).toHaveURL(/\/login$/);

  const usernameInput = page.locator('input:not([type="password"])').first();

  const passwordInput = page.locator('input[type="password"]').first();

  await expect(usernameInput).toBeVisible();
  await expect(passwordInput).toBeVisible();

  await usernameInput.fill(username);
  await passwordInput.fill(password);

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/crm$/);

  await expect(
    page.getByRole('heading', { name: 'CRM Dashboard' }),
  ).toBeVisible();
}

// Find the lead status dropdown, excluding the Activity Filter.
// The Activity Filter is a separate select with aria-label
// "Filter activities".
function getLeadStatusSelect(page: Page) {
  return page
    .locator('select:not([aria-label="Filter activities"])')
    .filter({
      has: page.locator('option[value="qualified"]'),
    })
    .first();
}

const statusLabels: Record<string, string> = {
  new: 'New',
  contacted: 'Contacted',
  qualified: 'Qualified',
  discovery_scheduled: 'Discovery Scheduled',
  follow_up: 'Follow Up',
  proposal_pending: 'Proposal Pending',
  proposal_sent: 'Proposal Sent',
  won: 'Won',
  lost: 'Lost',
};

// ============================================================
// CRM AUTHENTICATION
// ============================================================

test.describe('CRM Authentication', () => {
  test('unauthenticated user is redirected to login', async ({ page }) => {
    await page.goto('/crm');

    await expect(page).toHaveURL(/\/login$/);

    await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
  });

  test('valid CRM login opens the dashboard', async ({ page }) => {
    await login(page);

    await expect(
      page.getByRole('button', { name: /Refresh Dashboard/i }),
    ).toBeVisible();
  });

  test('CRM session survives page reload', async ({ page }) => {
    await login(page);

    await page.reload();

    await expect(page).toHaveURL(/\/crm$/);

    await expect(
      page.getByRole('heading', { name: 'CRM Dashboard' }),
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: /Refresh Dashboard/i }),
    ).toBeVisible();
  });
});

// ============================================================
// CRM LEAD WORKFLOW
// ============================================================

test.describe('CRM Lead Workflow', () => {
  // ----------------------------------------------------------
  // 4. Open the first lead
  // ----------------------------------------------------------

  test('user can open the first lead', async ({ page }) => {
    await login(page);

    const leadRows = page.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();

    await leadRows.first().click();

    await expect(page).toHaveURL(/\/crm\/leads\/[^/]+$/);
  });

  // ----------------------------------------------------------
  // 5. Update lead status and verify status history
  // ----------------------------------------------------------

  test('user can update lead status and see status history', async ({
    page,
  }) => {
    // 1. Login.
    await login(page);

    // 2. Open the first lead.
    const leadRows = page.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();

    await leadRows.first().click();

    await expect(page).toHaveURL(/\/crm\/leads\/[^/]+$/);

    // 3. Extract the lead ID.
    const leadUrl = page.url();
    const leadIdMatch = leadUrl.match(/\/crm\/leads\/([^/]+)$/);

    expect(leadIdMatch).not.toBeNull();

    const leadId = leadIdMatch![1];

    console.log('CURRENT LEAD ID:', leadId);
    console.log('CURRENT PAGE:', page.url());

    // 4. Open the Activity tab.
    await page
      .getByRole('button', {
        name: 'Activity',
      })
      .click();

    // 5. Find the actual lead-status dropdown.
    // Do not select the Activity Filter.
    const statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({
      timeout: 10000,
    });

    // 6. Determine the current and next statuses.
    const currentStatus = await statusSelect.inputValue();

    const nextStatus =
      currentStatus === 'qualified' ? 'follow_up' : 'qualified';

    const currentStatusLabel = statusLabels[currentStatus];
    const nextStatusLabel = statusLabels[nextStatus];

    expect(currentStatusLabel).toBeDefined();
    expect(nextStatusLabel).toBeDefined();

    console.log('CURRENT STATUS:', currentStatus, currentStatusLabel);

    console.log('NEXT STATUS:', nextStatus, nextStatusLabel);

    // 7. Authentication diagnostics.
    console.log('--- AUTHENTICATION DIAGNOSTICS ---');

    const cookies = await page.context().cookies();

    console.log(
      'COOKIES:',
      cookies.map((cookie) => ({
        name: cookie.name,
        domain: cookie.domain,
        path: cookie.path,
        httpOnly: cookie.httpOnly,
        secure: cookie.secure,
        sameSite: cookie.sameSite,
      })),
    );

    const meResponse = await page.request.get(`${API_BASE_URL}/api/auth/me/`);

    console.log('AUTH ME STATUS:', meResponse.status());
    console.log('AUTH ME RESPONSE:', await meResponse.text());

    expect(meResponse.ok()).toBeTruthy();

    console.log('--- END AUTHENTICATION DIAGNOSTICS ---');

    // 8. Select the next lead status.
    await statusSelect.selectOption(nextStatus);

    await expect(statusSelect).toHaveValue(nextStatus);

    // 9. Locate the Update Status button.
    const updateStatusButton = page.getByRole('button', {
      name: 'Update Status',
    });

    await expect(updateStatusButton).toBeEnabled();

    // 10. Register the response listeners BEFORE clicking.
    const statusResponsePromise = page.waitForResponse(
      (response) =>
        response.url() === `${API_BASE_URL}/api/crm/leads/${leadId}/status/` &&
        response.request().method() === 'PUT',
    );

    const statusHistoryResponsePromise = page.waitForResponse(
      (response) =>
        response.url() ===
          `${API_BASE_URL}/api/crm/leads/${leadId}/status-history/` &&
        response.request().method() === 'GET' &&
        response.status() === 200,
    );

    // 11. Update the lead status.
    await updateStatusButton.click();

    // 12. Verify the status update response.
    const statusResponse = await statusResponsePromise;

    console.log('STATUS UPDATE API URL:', statusResponse.url());

    console.log('STATUS UPDATE API METHOD:', statusResponse.request().method());

    console.log('STATUS UPDATE API STATUS:', statusResponse.status());

    const statusResponseText = await statusResponse.text();

    console.log('STATUS UPDATE API RESPONSE:', statusResponseText);

    expect(statusResponse.ok()).toBeTruthy();

    const updatedLead = JSON.parse(statusResponseText);

    expect(updatedLead.success).toBeTruthy();
    expect(updatedLead.lead.status).toBe(nextStatus);

    // 13. Verify the refreshed status-history response.
    const statusHistoryResponse = await statusHistoryResponsePromise;

    console.log('STATUS HISTORY API URL:', statusHistoryResponse.url());

    console.log('STATUS HISTORY API STATUS:', statusHistoryResponse.status());

    const statusHistoryText = await statusHistoryResponse.text();

    console.log('STATUS HISTORY API RESPONSE:', statusHistoryText);

    expect(statusHistoryResponse.ok()).toBeTruthy();

    // 14. Parse and validate the history response.
    let statusHistoryData: {
      success?: boolean;
      history?: Array<{
        old_status?: string;
        new_status?: string;
        changed_by?: number;
        changed_by_username?: string;
      }>;
    };

    try {
      statusHistoryData = JSON.parse(statusHistoryText);
    } catch (error) {
      throw new Error(
        `Status history API did not return valid JSON.\n` +
          `Response:\n${statusHistoryText}\n` +
          `Error: ${error}`,
      );
    }

    expect(statusHistoryData.success).toBeTruthy();

    const history = statusHistoryData.history ?? [];

    console.log('STATUS HISTORY ITEM COUNT:', history.length);

    console.log('STATUS HISTORY DATA:', JSON.stringify(history, null, 2));

    // 15. Confirm the expected transition exists in the API.
    const expectedHistoryEntry = history.find(
      (item) =>
        item.old_status === currentStatus && item.new_status === nextStatus,
    );

    expect(
      expectedHistoryEntry,
      `Expected status transition "${currentStatus} → ${nextStatus}" was not found in the status-history API response.`,
    ).toBeDefined();

    // 16. Confirm the dropdown reflects the new status.
    await expect(statusSelect).toHaveValue(nextStatus);

    // 17. Confirm the status history is visible in the UI.
    // The UI displays "Follow Up", while the API value is
    // "follow_up", so use the display labels.
    const expectedHistoryPattern = new RegExp(
      `${currentStatusLabel}\\s*→\\s*${nextStatusLabel}`,
      'i',
    );

    const historyEntry = page
      .locator('p')
      .filter({
        hasText: expectedHistoryPattern,
      })
      .first();

    await expect(historyEntry).toBeVisible({
      timeout: 10000,
    });

    console.log(
      'STATUS HISTORY UI ENTRY FOUND:',
      await historyEntry.innerText(),
    );
  });

  // ----------------------------------------------------------
  // 6. Verify lead status persists after reload
  // ----------------------------------------------------------

  test('updated lead status persists after reload', async ({ page }) => {
    // 1. Login.
    await login(page);

    // 2. Find a lead link on the dashboard.
    const leadLink = page.locator('a[href*="/crm/leads/"]').first();

    await expect(leadLink).toBeVisible({
      timeout: 10000,
    });

    const href = await leadLink.getAttribute('href');

    if (!href) {
      throw new Error('Could not find lead link href.');
    }

    // 3. Extract the lead ID.
    const leadIdMatch = href.match(/\/crm\/leads\/(\d+)/);

    if (!leadIdMatch) {
      throw new Error(`Could not extract lead ID from href: ${href}`);
    }

    const leadId = leadIdMatch[1];

    console.log('PERSISTENCE TEST LEAD ID:', leadId);

    // 4. Navigate to the lead detail page once.
    await page.goto(`/crm/leads/${leadId}`);

    await expect(
      page
        .getByText('Lead Details', {
          exact: false,
        })
        .first(),
    ).toBeVisible({
      timeout: 10000,
    });

    // 5. Open Activity before looking for the status dropdown.
    await page
      .getByRole('button', {
        name: 'Activity',
      })
      .click();

    // 6. Find the actual status dropdown.
    // Explicitly exclude the Activity Filter.
    let statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({
      timeout: 10000,
    });

    // 7. Determine the next status to save.
    const currentStatus = await statusSelect.inputValue();

    console.log('PERSISTENCE TEST CURRENT STATUS:', currentStatus);

    const nextStatus =
      currentStatus === 'qualified' ? 'follow_up' : 'qualified';

    console.log('PERSISTENCE TEST NEXT STATUS:', nextStatus);

    // 8. Select the new status.
    await statusSelect.selectOption(nextStatus);

    await expect(statusSelect).toHaveValue(nextStatus);

    // 9. Register the API response listener before clicking.
    const statusResponsePromise = page.waitForResponse(
      (response) =>
        response.url() === `${API_BASE_URL}/api/crm/leads/${leadId}/status/` &&
        response.request().method() === 'PUT',
    );

    // 10. Save the status.
    await page
      .getByRole('button', {
        name: 'Update Status',
      })
      .click();

    const statusResponse = await statusResponsePromise;

    console.log('PERSISTENCE UPDATE STATUS:', statusResponse.status());

    const responseText = await statusResponse.text();

    console.log('PERSISTENCE UPDATE RESPONSE:', responseText);

    expect(statusResponse.ok()).toBeTruthy();

    const updateData = JSON.parse(responseText);

    expect(updateData.success).toBeTruthy();
    expect(updateData.lead.status).toBe(nextStatus);

    // 11. Reload the lead page to test persistence.
    await page.reload();

    await expect(
      page
        .getByText('Lead Details', {
          exact: false,
        })
        .first(),
    ).toBeVisible({
      timeout: 10000,
    });

    // IMPORTANT:
    // Reloading may reset the selected tab.
    // Open Activity again before locating its status control.
    await page
      .getByRole('button', {
        name: 'Activity',
      })
      .click();

    // Reacquire the locator after reload and tab navigation.
    statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({
      timeout: 10000,
    });

    // 12. Confirm the saved status survived the reload.
    await expect(statusSelect).toHaveValue(nextStatus);

    console.log('PERSISTENCE CHECK PASSED:', nextStatus);
  });
});
