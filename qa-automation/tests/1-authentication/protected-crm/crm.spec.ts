import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { env } from 'node:process';
import { createApiClient } from '../../../api/apiClient';
import {
  validDiscoveryCallPayload,
  validLeadPayload,
} from '../../../api/testData';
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
 * Performs an explicit login for tests that verify authentication.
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
 * Opens the CRM dashboard using the authenticated storageState
 * configured by the Playwright project.
 */
async function openAuthenticatedDashboard(page: Page) {
  await page.goto('/crm');

  await expect(page).toHaveURL(/\/crm(?:#.*)?$/);
  await expect(
    page.getByRole('heading', { name: 'CRM Dashboard' }),
  ).toBeVisible();
}

/**
 * Creates a unique lead and opportunity using an authenticated API session.
 * The API session is disposed after the test data has been created.
 */
async function createPipelineOpportunity(
  playwright: typeof import('playwright'),
): Promise<{
  leadId: string;
  opportunityId: string;
  opportunityName: string;
}> {
  const { username, password } = requireCrmCredentials();

  const apiContext = await playwright.request.newContext({
    baseURL: API_BASE_URL,
    storageState: {
      cookies: [],
      origins: [],
    },
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  try {
    // Obtain a CSRF token and its associated cookie.
    const csrfResponse = await apiContext.get('/api/auth/csrf/');

    expect(csrfResponse.status(), 'The API should provide a CSRF token').toBe(
      200,
    );

    const csrfData = await csrfResponse.json();
    const csrfToken = csrfData.csrfToken;

    expect(csrfToken).toBeTruthy();

    // Authenticate using the same request context.
    const loginResponse = await apiContext.post('/api/auth/login/', {
      data: { username, password },
      headers: {
        'X-CSRFToken': csrfToken,
      },
    });

    expect(loginResponse.status(), 'The CRM API login should succeed').toBe(
      200,
    );

    const loginData = await loginResponse.json();
    expect(loginData.success).toBe(true);

    // Generate unique data so the test does not depend on existing records.
    const uniqueSuffix = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;

    const opportunityName = `Playwright Pipeline Opportunity ${uniqueSuffix}`;

    const leadResponse = await apiContext.post('/api/leads/', {
      data: {
        ...validLeadPayload(),
        name: `Playwright Pipeline Lead ${uniqueSuffix}`,
      },
      headers: {
        'X-CSRFToken': csrfToken,
      },
    });

    expect(
      leadResponse.status(),
      'The API should create a dedicated test lead',
    ).toBe(201);

    const leadData = await leadResponse.json();
    expect(leadData.lead?.id).toBeTruthy();

    const leadId = String(leadData.lead.id);

    // Link the new opportunity to the lead created above.
    const opportunityResponse = await apiContext.post('/api/opportunities/', {
      data: {
        lead: Number(leadId),
        name: opportunityName,
        stage: 'prospect',
        estimated_value: '2500.00',
        description: 'Created by the Playwright CRM regression suite',
      },
      headers: {
        'X-CSRFToken': csrfToken,
      },
    });

    expect(
      opportunityResponse.status(),
      'The API should create a dedicated test opportunity',
    ).toBe(201);

    const opportunityData = await opportunityResponse.json();
    expect(opportunityData.id).toBeTruthy();

    return {
      leadId,
      opportunityId: String(opportunityData.id),
      opportunityName,
    };
  } finally {
    await apiContext.dispose();
  }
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

  test('discovery call status can be updated', async ({ page, playwright }) => {
    const apiContext = await playwright.request.newContext({
      extraHTTPHeaders: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    try {
      const email = validLeadPayload().email;

      // Obtain the CSRF token and cookie.
      const csrfResponse = await apiContext.get(
        `${API_BASE_URL}/api/auth/csrf/`,
      );

      expect(
        csrfResponse.ok(),
        'The CSRF endpoint should respond successfully',
      ).toBeTruthy();

      const csrfData = await csrfResponse.json();
      const csrfToken = csrfData.csrfToken;

      expect(csrfToken, 'The backend should return a CSRF token').toBeTruthy();

      // Create a dedicated discovery call using the CSRF token.
      const createResponse = await apiContext.post(
        `${API_BASE_URL}/api/discovery-calls/`,
        {
          data: validDiscoveryCallPayload(email),
          headers: {
            'X-CSRFToken': csrfToken,
          },
        },
      );

      expect(
        createResponse.status(),
        'The API should create a dedicated discovery call successfully',
      ).toBe(201);

      const createData = await createResponse.json();
      expect(createData.id).toBeTruthy();

      // Verify the status update through the CRM UI.
      const discoveryCalls = new DiscoveryCallsPage(page);
      await discoveryCalls.goto();

      const statusSelect = discoveryCalls.statusSelects.first();
      await expect(statusSelect).toBeVisible({ timeout: 10000 });

      const currentStatus = await statusSelect.inputValue();
      const nextStatus =
        currentStatus === 'scheduled' ? 'completed' : 'scheduled';

      await statusSelect.selectOption(nextStatus);
      await expect(statusSelect).toHaveValue(nextStatus);
    } finally {
      await apiContext.dispose();
    }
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

  test('pipeline stages are displayed', async ({ page, playwright }) => {
    const { opportunityName } = await createPipelineOpportunity(playwright);

    const pipeline = new PipelinePage(page);

    await pipeline.goto();

    const stageSelect = page.getByRole('combobox', {
      name: `Change stage for ${opportunityName}`,
    });

    await expect(stageSelect).toBeVisible({ timeout: 10000 });

    const stageOptions = await stageSelect
      .locator('option')
      .evaluateAll((options) =>
        options.map((option) => (option as HTMLOptionElement).value),
      );

    expect(stageOptions).toEqual(
      expect.arrayContaining([
        'prospect',
        'qualified',
        'proposal',
        'negotiation',
        'won',
        'lost',
      ]),
    );
  });

  test('opportunity stage can be changed', async ({ page, playwright }) => {
    const { opportunityId, opportunityName } =
      await createPipelineOpportunity(playwright);

    const pipeline = new PipelinePage(page);

    await pipeline.goto();

    const stageSelect = page.getByRole('combobox', {
      name: `Change stage for ${opportunityName}`,
    });

    await expect(stageSelect).toBeVisible({ timeout: 10000 });
    await expect(stageSelect).toHaveValue('prospect');

    // Listen for the API update before changing the stage.
    const updateResponsePromise = page.waitForResponse(
      (response) =>
        response.url() ===
          `${API_BASE_URL}/api/opportunities/${opportunityId}/` &&
        ['PATCH', 'PUT'].includes(response.request().method()),
    );

    await stageSelect.selectOption('qualified');

    const updateResponse = await updateResponsePromise;

    expect(
      updateResponse.ok(),
      'The opportunity stage update API request should succeed',
    ).toBeTruthy();

    // Verify the UI reflects the updated stage.
    await expect(stageSelect).toHaveValue('qualified');

    // Reload to verify the update was persisted by the backend.
    await page.reload();

    const reloadedStageSelect = page.getByRole('combobox', {
      name: `Change stage for ${opportunityName}`,
    });

    await expect(reloadedStageSelect).toBeVisible({
      timeout: 10000,
    });

    await expect(reloadedStageSelect).toHaveValue('qualified');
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

  test('can navigate from an opportunity to its lead', async ({
    page,
    playwright,
  }) => {
    const { leadId, opportunityName } =
      await createPipelineOpportunity(playwright);

    // Refresh dashboard data after creating the opportunity through the API.
    await page.reload();

    const opportunities = new OpportunitiesPage(page);

    await opportunities.goto();
    await opportunities.expectLoaded();

    // Find the link belonging to the opportunity created by this test.
    const opportunityLink = opportunities.opportunityLinks.filter({
      hasText: opportunityName,
    });

    await expect(opportunityLink).toBeVisible({ timeout: 10000 });

    await opportunityLink.click();

    // Verify that navigation opens the exact lead associated with the opportunity.
    await expect(page).toHaveURL(new RegExp(`/crm/leads/${leadId}/?$`));

    await expect(
      page.getByText('Lead Detail', { exact: true }).first(),
    ).toBeVisible({ timeout: 10000 });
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
      page.getByRole('heading', {
        name: 'Discovery Calls',
        exact: true,
      }),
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
    await login(page);

    const leadsTable = page.getByRole('table').filter({
      has: page.getByRole('columnheader', {
        name: 'Lead',
        exact: true,
      }),
    });

    const leadRows = leadsTable.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();
    await leadRows.first().click();

    await expect(page).toHaveURL(/\/crm\/leads\/[^/]+$/);
  });

  // ----------------------------------------------------------
  // Update lead status and verify status history
  // ----------------------------------------------------------

  test('user can update lead status and see status history', async ({
    page,
  }) => {
    await login(page);

    const leadsTable = page.getByRole('table').filter({
      has: page.getByRole('columnheader', {
        name: 'Lead',
        exact: true,
      }),
    });

    const leadRows = leadsTable.locator('tbody tr');

    await expect(leadRows.first()).toBeVisible();
    await leadRows.first().click();

    await expect(page).toHaveURL(/\/crm\/leads\/[^/]+$/);

    const leadUrl = page.url();
    const leadIdMatch = leadUrl.match(/\/crm\/leads\/([^/]+)$/);

    expect(leadIdMatch).not.toBeNull();

    const leadId = leadIdMatch![1];

    await page.getByRole('button', { name: 'Activity' }).click();

    const statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({ timeout: 10000 });

    const currentStatus = await statusSelect.inputValue();
    const nextStatus =
      currentStatus === 'qualified' ? 'follow_up' : 'qualified';

    const currentStatusLabel = statusLabels[currentStatus];
    const nextStatusLabel = statusLabels[nextStatus];

    expect(currentStatusLabel).toBeDefined();
    expect(nextStatusLabel).toBeDefined();

    // Verify that the authenticated session is still valid.
    const meResponse = await page.request.get(`${API_BASE_URL}/api/auth/me/`);
    expect(meResponse.ok()).toBeTruthy();

    await statusSelect.selectOption(nextStatus);
    await expect(statusSelect).toHaveValue(nextStatus);

    const updateStatusButton = page.getByRole('button', {
      name: 'Update Status',
    });

    await expect(updateStatusButton).toBeEnabled();

    // Register response listeners before submitting the status update.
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

    await updateStatusButton.click();

    // Verify the status-update API response.
    const statusResponse = await statusResponsePromise;

    expect(
      statusResponse.ok(),
      'The lead status update API request should succeed',
    ).toBeTruthy();

    const updatedLead = await statusResponse.json();

    expect(updatedLead.success).toBeTruthy();
    expect(updatedLead.lead.status).toBe(nextStatus);

    // Verify the status-history API response.
    const statusHistoryResponse = await statusHistoryResponsePromise;

    expect(
      statusHistoryResponse.ok(),
      'The status-history API request should succeed',
    ).toBeTruthy();

    const statusHistoryText = await statusHistoryResponse.text();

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

    // Confirm the expected transition exists in the API history.
    const expectedHistoryEntry = history.find(
      (item) =>
        item.old_status === currentStatus && item.new_status === nextStatus,
    );

    expect(
      expectedHistoryEntry,
      `Expected status transition "${currentStatus} → ${nextStatus}" was not found in the status-history API response.`,
    ).toBeDefined();

    // Confirm the dropdown reflects the updated status.
    await expect(statusSelect).toHaveValue(nextStatus);

    // Confirm the transition appears in the activity-history UI.
    const expectedHistoryPattern = new RegExp(
      `${currentStatusLabel}\\s*→\\s*${nextStatusLabel}`,
      'i',
    );

    const historyEntry = page
      .locator('p')
      .filter({ hasText: expectedHistoryPattern })
      .first();

    await expect(historyEntry).toBeVisible({ timeout: 10000 });
  });

  // ----------------------------------------------------------
  // Verify lead status persists after reload
  // ----------------------------------------------------------

  test('updated lead status persists after reload', async ({
    page,
    request,
  }) => {
    // Create a dedicated test lead through the API helper.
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

    // Navigate directly to the newly created lead.
    await page.goto(`/crm/leads/${leadId}`);

    await expect(
      page.getByText('Lead Detail', { exact: true }).first(),
    ).toBeVisible({ timeout: 10000 });

    // Open Activity and locate the status dropdown.
    await page.getByRole('button', { name: 'Activity' }).click();

    let statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({ timeout: 10000 });

    // Select a status different from the current status.
    const currentStatus = await statusSelect.inputValue();
    const nextStatus =
      currentStatus === 'qualified' ? 'follow_up' : 'qualified';

    await statusSelect.selectOption(nextStatus);
    await expect(statusSelect).toHaveValue(nextStatus);

    // Register the response listener before saving.
    const statusResponsePromise = page.waitForResponse(
      (response) =>
        response.url() === `${API_BASE_URL}/api/crm/leads/${leadId}/status/` &&
        response.request().method() === 'PUT',
    );

    await page.getByRole('button', { name: 'Update Status' }).click();

    const statusResponse = await statusResponsePromise;

    expect(
      statusResponse.ok(),
      'The lead status update API request should succeed',
    ).toBeTruthy();

    const updateData = await statusResponse.json();

    expect(updateData.success).toBeTruthy();
    expect(updateData.lead.status).toBe(nextStatus);

    // Reload the page and verify that the lead details render again.
    await page.reload();

    await expect(
      page.getByText('Lead Detail', { exact: true }).first(),
    ).toBeVisible({ timeout: 10000 });

    // Reopen Activity and locate the status dropdown.
    await page.getByRole('button', { name: 'Activity' }).click();

    statusSelect = getLeadStatusSelect(page);

    await expect(statusSelect).toBeVisible({ timeout: 10000 });

    // Verify the updated status persisted after reload.
    await expect(statusSelect).toHaveValue(nextStatus);
  });
});
