import { test, expect, Page } from '@playwright/test';
import { env } from 'node:process';
import { createApiClient } from '../../../api/apiClient';
import { validLeadPayload } from '../../../api/testData';
import { LoginPage } from '../../../pages/LoginPage';
import { DashboardPage } from '../../../pages/DashboardPage';
import { DiscoveryCallsPage } from '../../../pages/DiscoveryCallsPage';
import { PipelinePage } from '../../../pages/PipelinePage';
import { OpportunitiesPage } from '../../../pages/OpportunitiesPage';

// ============================================================
// CONFIGURATION AND HELPERS
// ============================================================

const API_BASE_URL = 'http://127.0.0.1:8000';

function requireCrmCredentials(): {
  username: string;
  password: string;
} {
  const username = env.CRM_USERNAME;
  const password = env.CRM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CRM_USERNAME and CRM_PASSWORD environment variables are required to run CRM tests.',
    );
  }

  return { username, password };
}

/**
 * Performs an explicit login.
 * Keep this helper for tests that specifically verify authentication.
 */
async function login(page: Page) {
  const { username, password } = requireCrmCredentials();
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/crm(?:#.*)?$/);
  await expect(
    page.getByRole('heading', { name: 'CRM Dashboard' }),
  ).toBeVisible();
}

/**
 * Uses the authenticated storageState supplied by the Playwright project.
 */
async function openAuthenticatedDashboard(page: Page) {
  await page.goto('/crm');

  await expect(page).toHaveURL(/\/crm(?:#.*)?$/);
  await expect(
    page.getByRole('heading', { name: 'CRM Dashboard' }),
  ).toBeVisible();
}

/**
 * Temporary diagnostics for investigating lead-detail rendering.
 * Captures the current URL, document title, and visible body text.
 */
async function logLeadPageDiagnostics(page: Page, stage: string) {
  console.log(`--- LEAD PAGE DIAGNOSTICS: ${stage} ---`);
  console.log('PERSISTENCE PAGE URL:', page.url());
  console.log('PERSISTENCE PAGE TITLE:', await page.title());

  const bodyText = await page.locator('body').innerText();

  console.log('PERSISTENCE PAGE BODY:', bodyText.slice(0, 3000));
  console.log(`--- END LEAD PAGE DIAGNOSTICS: ${stage} ---`);
}

/**
 * Locates the lead-status dropdown while excluding the Activity Filter.
 */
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
  test('unauthenticated user is redirected to login', async ({ browser }) => {
    const context = await browser.newContext({
      baseURL: 'http://127.0.0.1:5173',
      storageState: {
        cookies: [],
        origins: [],
      },
    });

    try {
      const page = await context.newPage();

      await page.goto('/crm');

      await expect(page).toHaveURL(/\/login$/);
      await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
    } finally {
      await context.close();
    }
  });

  test('valid CRM login opens the dashboard', async ({ page }) => {
    await login(page);

    await expect(
      page.getByRole('button', { name: /Refresh Dashboard/i }),
    ).toBeVisible();
  });

  test('invalid CRM credentials are rejected', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.loginWithInvalidCredentials();
    await loginPage.expectLoginError();

    await expect(page).toHaveURL(/\/login$/);
  });

  test('CRM session survives page reload', async ({ page }) => {
    await login(page);
    await page.reload();

    await expect(page).toHaveURL(/\/crm(?:#.*)?$/);
    await expect(
      page.getByRole('heading', { name: 'CRM Dashboard' }),
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: /Refresh Dashboard/i }),
    ).toBeVisible();
  });
});

// ============================================================
// CRM DASHBOARD
// ============================================================

test.describe('CRM Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await openAuthenticatedDashboard(page);
  });

  test('dashboard loads successfully', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.expectLoaded();
  });

  test('dashboard quick actions are visible', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.expectLoaded();
    await dashboard.expectQuickActions();
  });

  test('dashboard refresh works', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.expectLoaded();
    await dashboard.refresh();
  });
});

// ============================================================
// CRM DISCOVERY CALLS
// ============================================================

test.describe('CRM Discovery Calls', () => {
  test.beforeEach(async ({ page }) => {
    await openAuthenticatedDashboard(page);
  });

  test('discovery calls page loads successfully', async ({ page }) => {
    const discoveryCalls = new DiscoveryCallsPage(page);

    await discoveryCalls.goto();
    await discoveryCalls.expectLoaded();
  });

  test('discovery call data is displayed', async ({ page }) => {
    const discoveryCalls = new DiscoveryCallsPage(page);

    await discoveryCalls.goto();
    await discoveryCalls.expectDiscoveryCallData();
  });

  test('discovery call status can be updated', async ({ page }) => {
    const discoveryCalls = new DiscoveryCallsPage(page);

    await discoveryCalls.goto();

    const count = await discoveryCalls.getCallCount();
    test.skip(count === 0, 'No discovery calls are available to update');

    const currentStatus = await discoveryCalls.getFirstCallStatus();
    const nextStatus =
      currentStatus === 'scheduled' ? 'completed' : 'scheduled';

    await discoveryCalls.updateFirstCallStatus(nextStatus);

    await expect(discoveryCalls.statusSelects.first()).toHaveValue(nextStatus);
  });
});

// ============================================================
// CRM SALES PIPELINE
// ============================================================

test.describe('CRM Sales Pipeline', () => {
  test.beforeEach(async ({ page }) => {
    await openAuthenticatedDashboard(page);
  });

  test('sales pipeline page loads successfully', async ({ page }) => {
    const pipeline = new PipelinePage(page);

    await pipeline.goto();
    await pipeline.expectLoaded();
  });

  test('pipeline stages are displayed', async ({ page }) => {
    const pipeline = new PipelinePage(page);

    await pipeline.goto();

    const count = await pipeline.getOpportunityCount();
    test.skip(count === 0, 'No opportunities are available in the pipeline');

    const options = await pipeline.getFirstOpportunityStageOptions();
    expect(options.length).toBeGreaterThan(0);
  });

  test('opportunity stage can be changed', async ({ page }) => {
    const pipeline = new PipelinePage(page);

    await pipeline.goto();

    const count = await pipeline.getOpportunityCount();
    test.skip(count === 0, 'No opportunities are available to update');

    const currentStage = await pipeline.getFirstOpportunityStage();
    const options = await pipeline.getFirstOpportunityStageOptions();
    const nextStage = options.find((option) => option.value !== currentStage);

    test.skip(!nextStage, 'No alternative pipeline stage is available');

    await pipeline.changeFirstOpportunityStage(nextStage!.value);

    await expect(pipeline.stageSelects.first()).toHaveValue(nextStage!.value);
  });
});

// ============================================================
// CRM OPPORTUNITIES
// ============================================================

test.describe('CRM Opportunities', () => {
  test.beforeEach(async ({ page }) => {
    await openAuthenticatedDashboard(page);
  });

  test('opportunities are displayed', async ({ page }) => {
    const opportunities = new OpportunitiesPage(page);

    await opportunities.goto();
    await opportunities.expectLoaded();
  });

  test('can navigate from an opportunity to its lead', async ({ page }) => {
    const opportunities = new OpportunitiesPage(page);

    await opportunities.goto();

    const count = await opportunities.getOpportunityCount();
    test.skip(count === 0, 'No opportunities are available to open');

    await opportunities.openFirstOpportunity();

    await expect(page).toHaveURL(/\/crm\/leads\/.+/);
  });
});

// ============================================================
// CRM CRITICAL NAVIGATION
// ============================================================

test.describe('CRM Critical Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await openAuthenticatedDashboard(page);
  });

  test('Dashboard navigates to Discovery Calls', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.expectLoaded();
    await dashboard.openDiscoveryCalls();

    await expect(page).toHaveURL(/\/crm\/discovery/);
    await expect(
      page.getByRole('heading', { name: 'Discovery Calls' }),
    ).toBeVisible();
  });

  test('Dashboard navigates to Pipeline', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.expectLoaded();
    await dashboard.openPipeline();

    await expect(page).toHaveURL(/\/crm\/pipeline/);
    await expect(
      page.getByRole('heading', { name: 'Opportunity Pipeline' }),
    ).toBeVisible();
  });

  test('sidebar navigates to Dashboard', async ({ page }) => {
    const sidebar = page.locator('aside');

    await sidebar.getByRole('link', { name: /Dashboard/i }).click();

    await expect(page).toHaveURL(/\/crm(?:#.*)?$/);
    await expect(
      page.getByRole('heading', { name: 'CRM Dashboard' }),
    ).toBeVisible();
  });

  test('sidebar navigates to Discovery Calls', async ({ page }) => {
    const sidebar = page.locator('aside');

    await sidebar.getByRole('link', { name: /Discovery Calls/i }).click();

    await expect(page).toHaveURL(/\/crm\/discovery/);
    await expect(
      page.getByRole('heading', { name: 'Discovery Calls' }),
    ).toBeVisible();
  });

  test('sidebar navigates to Opportunities', async ({ page }) => {
    const sidebar = page.locator('aside');

    await sidebar.getByRole('link', { name: /Opportunities/i }).click();

    await expect(page).toHaveURL(/\/crm#opportunities/);
    await expect(
      page.getByRole('heading', { name: 'Recent Opportunities' }),
    ).toBeVisible();
  });

  test('sidebar navigates to Pipeline', async ({ page }) => {
    const sidebar = page.locator('aside');

    await sidebar.getByRole('link', { name: /Pipeline/i }).click();

    await expect(page).toHaveURL(/\/crm\/pipeline/);
    await expect(
      page.getByRole('heading', { name: 'Opportunity Pipeline' }),
    ).toBeVisible();
  });
});

// ============================================================
// CRM LEAD WORKFLOW
// ============================================================

test.describe('CRM Lead Workflow', () => {
  // ----------------------------------------------------------
  // Open the first lead
  // ----------------------------------------------------------

  test('user can open the first lead', async ({ page }) => {
    // 1. Log in and verify that the CRM dashboard opens.
    await login(page);

    // 2. Locate and open the first available lead.
    const leadRows = page.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();
    await leadRows.first().click();

    // 3. Verify that the browser navigated to a lead-detail route.
    await expect(page).toHaveURL(/\/crm\/leads\/[^/]+$/);
  });

  // ----------------------------------------------------------
  // Update lead status and verify status history
  // ----------------------------------------------------------

  test('user can update lead status and see status history', async ({
    page,
  }) => {
    // 1. Log in and verify the CRM dashboard.
    await login(page);

    // 2. Open the first available lead.
    const leadRows = page.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();
    await leadRows.first().click();

    // 3. Verify the lead URL and extract its ID.
    await expect(page).toHaveURL(/\/crm\/leads\/[^/]+$/);

    const leadUrl = page.url();
    const leadIdMatch = leadUrl.match(/\/crm\/leads\/([^/]+)$/);

    expect(leadIdMatch).not.toBeNull();

    const leadId = leadIdMatch![1];

    console.log('CURRENT LEAD ID:', leadId);
    console.log('CURRENT PAGE:', page.url());

    // 4. Open the Activity section.
    await page.getByRole('button', { name: 'Activity' }).click();

    // 5. Locate the lead-status dropdown.
    const statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({ timeout: 10000 });

    // 6. Determine the current and next status.
    const currentStatus = await statusSelect.inputValue();
    const nextStatus =
      currentStatus === 'qualified' ? 'follow_up' : 'qualified';

    const currentStatusLabel = statusLabels[currentStatus];
    const nextStatusLabel = statusLabels[nextStatus];

    expect(currentStatusLabel).toBeDefined();
    expect(nextStatusLabel).toBeDefined();

    console.log('CURRENT STATUS:', currentStatus, currentStatusLabel);
    console.log('NEXT STATUS:', nextStatus, nextStatusLabel);

    // 7. Diagnose the current authentication session.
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

    // 8. Select the next status.
    await statusSelect.selectOption(nextStatus);
    await expect(statusSelect).toHaveValue(nextStatus);

    // 9. Verify the Update Status button is enabled.
    const updateStatusButton = page.getByRole('button', {
      name: 'Update Status',
    });

    await expect(updateStatusButton).toBeEnabled();

    // 10. Register listeners for the status update and history requests.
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

    // 11. Submit the status update.
    await updateStatusButton.click();

    // 12. Verify the status-update API response.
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

    // 13. Verify the status-history API response.
    const statusHistoryResponse = await statusHistoryResponsePromise;

    console.log('STATUS HISTORY API URL:', statusHistoryResponse.url());
    console.log('STATUS HISTORY API STATUS:', statusHistoryResponse.status());

    const statusHistoryText = await statusHistoryResponse.text();

    console.log('STATUS HISTORY API RESPONSE:', statusHistoryText);

    expect(statusHistoryResponse.ok()).toBeTruthy();

    // 14. Parse and validate the status-history response.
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

    // 15. Confirm the expected status transition exists in the API history.
    const expectedHistoryEntry = history.find(
      (item) =>
        item.old_status === currentStatus && item.new_status === nextStatus,
    );

    expect(
      expectedHistoryEntry,
      `Expected status transition "${currentStatus} → ${nextStatus}" was not found in the status-history API response.`,
    ).toBeDefined();

    // 16. Confirm that the dropdown reflects the updated status.
    await expect(statusSelect).toHaveValue(nextStatus);

    // 17. Confirm that the transition appears in the activity history UI.
    const expectedHistoryPattern = new RegExp(
      `${currentStatusLabel}\\s*→\\s*${nextStatusLabel}`,
      'i',
    );

    const historyEntry = page
      .locator('p')
      .filter({ hasText: expectedHistoryPattern })
      .first();

    await expect(historyEntry).toBeVisible({ timeout: 10000 });

    console.log(
      'STATUS HISTORY UI ENTRY FOUND:',
      await historyEntry.innerText(),
    );
  });

  // ----------------------------------------------------------
  // Verify lead status persists after reload
  // ----------------------------------------------------------

  test('updated lead status persists after reload', async ({
    page,
    request,
  }) => {
    // 1. Create a dedicated test lead through the existing API helper.
    const api = createApiClient(request);

    const payload = {
      ...validLeadPayload(),
      name: `Playwright Persistence Test ${Date.now()}`,
      company: 'Victora Playwright Test Ltd',
      challenge: 'Verify CRM lead status persists after reload',
    };

    const createResponse = await api.createLead(payload);

    expect(
      createResponse.status(),
      'The API should create a dedicated test lead successfully',
    ).toBe(201);

    const createData = await createResponse.json();

    expect(createData.lead?.id).toBeTruthy();

    const leadId = String(createData.lead.id);

    console.log('PERSISTENCE TEST CREATED LEAD ID:', leadId);

    // 2. Register network diagnostics BEFORE navigating to the lead.
    // These listeners help identify API errors and failed requests in WebKit.
    page.on('response', (response) => {
      if (response.url().includes('/api/') || response.status() >= 400) {
        console.log(
          '[LEAD PAGE API RESPONSE]',
          response.status(),
          response.request().method(),
          response.url(),
        );
      }
    });

    page.on('requestfailed', (request) => {
      console.log(
        '[LEAD PAGE REQUEST FAILED]',
        request.method(),
        request.url(),
        request.failure()?.errorText,
      );
    });

    // 3. Navigate directly to the newly created lead.
    await page.goto(`/crm/leads/${leadId}`);

    // 4. Capture diagnostics before asserting that the lead has rendered.
    await logLeadPageDiagnostics(page, 'after opening lead');

    // Keep this assertion strict: a failed data load should not be hidden.
    // 4. Verify that the lead-detail heading is visible.
    await expect(
      page.getByText('Lead Detail', { exact: true }).first(),
    ).toBeVisible({ timeout: 10000 });

    // 5. Open Activity and locate the status dropdown.
    await page.getByRole('button', { name: 'Activity' }).click();

    let statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({ timeout: 10000 });

    // 6. Select a status different from the current status.
    const currentStatus = await statusSelect.inputValue();

    console.log('PERSISTENCE TEST CURRENT STATUS:', currentStatus);

    const nextStatus =
      currentStatus === 'qualified' ? 'follow_up' : 'qualified';

    console.log('PERSISTENCE TEST NEXT STATUS:', nextStatus);

    await statusSelect.selectOption(nextStatus);
    await expect(statusSelect).toHaveValue(nextStatus);

    // 7. Register the status-update response listener before saving.
    const statusResponsePromise = page.waitForResponse(
      (response) =>
        response.url() === `${API_BASE_URL}/api/crm/leads/${leadId}/status/` &&
        response.request().method() === 'PUT',
    );

    // 8. Save the new status.
    await page.getByRole('button', { name: 'Update Status' }).click();

    const statusResponse = await statusResponsePromise;

    console.log('PERSISTENCE UPDATE STATUS:', statusResponse.status());

    const responseText = await statusResponse.text();

    console.log('PERSISTENCE UPDATE RESPONSE:', responseText);

    expect(statusResponse.ok()).toBeTruthy();

    const updateData = JSON.parse(responseText);

    expect(updateData.success).toBeTruthy();
    expect(updateData.lead.status).toBe(nextStatus);

    // 9. Reload the page and capture diagnostics again.
    await page.reload();

    await logLeadPageDiagnostics(page, 'after reloading lead');

    // 10. Verify that the lead details render after reload.
    // 10. Verify that the lead-detail heading is visible after reload.
    await expect(
      page.getByText('Lead Detail', { exact: true }).first(),
    ).toBeVisible({ timeout: 10000 });

    // 11. Reopen Activity and locate the status dropdown.
    await page.getByRole('button', { name: 'Activity' }).click();

    statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({ timeout: 10000 });

    // 12. Verify the updated status persisted after reload.
    await expect(statusSelect).toHaveValue(nextStatus);

    console.log('PERSISTENCE CHECK PASSED:', nextStatus);
  });
});
