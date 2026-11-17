import { test, expect } from '../../../fixtures/fixtures';
import {
  validLeadPayload,
  uniqueTestId,
  uniqueEmail,
} from '../../../api/testData';
import { DashboardPage } from '../../../pages/DashboardPage';

async function createUiTestLead(
  api: {
    createLead: (payload: Record<string, unknown>) => Promise<{
      status: () => number;
      json: () => Promise<any>;
    }>;
  },
  overrides: Record<string, unknown> = {},
) {
  const payload = {
    ...validLeadPayload(),
    name: uniqueTestId('ui-lead'),
    email: uniqueEmail('ui-lead'),
    company: uniqueTestId('ui-company'),
    ...overrides,
  };

  const response = await api.createLead(payload);

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.success).toBe(true);
  expect(body.lead).toBeDefined();

  return body.lead;
}

async function openLeadPipeline(page: import('@playwright/test').Page) {
  await page.goto('/crm');

  const dashboard = new DashboardPage(page);

  await dashboard.expectLoaded();
  await dashboard.viewAllLeadsButton.click();

  const pipeline = page.locator('#lead-pipeline');

  await expect(pipeline).toBeVisible();

  return pipeline;
}

async function waitForLeadListResponse(
  page: import('@playwright/test').Page,
  action: () => Promise<unknown>,
  expectedParams: Record<string, string> = {},
) {
  const responsePromise = page.waitForResponse((response) => {
    const url = new URL(response.url());

    return (
      response.request().method() === 'GET' &&
      url.pathname.endsWith('/crm/leads/') &&
      response.status() === 200 &&
      url.searchParams.size === Object.keys(expectedParams).length &&
      Object.entries(expectedParams).every(
        ([key, value]) => url.searchParams.get(key) === value,
      )
    );
  });

  await action();
  await responsePromise;
}

test.describe('CRM Lead Search and Filtering', () => {
  test('searches leads independently by name, email and company', async ({
    page,
    api,
  }) => {
    const lead = await createUiTestLead(api);

    const pipeline = await openLeadPipeline(page);
    const searchInput = page.getByLabel(
      'Search leads by name, email or company',
    );

    const rows = pipeline.locator('tbody tr');

    for (const searchTerm of [lead.name, lead.email, lead.company]) {
      await waitForLeadListResponse(page, () => searchInput.fill(searchTerm), {
        search: searchTerm,
      });

      await expect(rows).toHaveCount(1);
      await expect(rows.first()).toContainText(lead.name);
      await expect(rows.first()).toContainText(lead.email);
    }
  });

  test('filters leads by status', async ({ page, api }) => {
    const lead = await createUiTestLead(api);

    const pipeline = await openLeadPipeline(page);
    const searchInput = page.getByLabel(
      'Search leads by name, email or company',
    );
    const statusFilter = page.getByLabel('Filter leads by status');

    await waitForLeadListResponse(page, () => searchInput.fill(lead.email), {
      search: lead.email,
    });

    await waitForLeadListResponse(
      page,
      () => statusFilter.selectOption(lead.status),
      {
        search: lead.email,
        status: lead.status,
      },
    );

    const rows = pipeline.locator('tbody tr');

    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(lead.name);
  });

  test('filters leads by category', async ({ page, api }) => {
    const lead = await createUiTestLead(api, {
      budget: '10_25k',
    });

    expect(lead.lead_category).toBe('medium_priority');

    const pipeline = await openLeadPipeline(page);
    const searchInput = page.getByLabel(
      'Search leads by name, email or company',
    );
    const categoryFilter = page.getByLabel('Filter leads by category');

    await waitForLeadListResponse(page, () => searchInput.fill(lead.email), {
      search: lead.email,
    });

    await waitForLeadListResponse(
      page,
      () => categoryFilter.selectOption(lead.lead_category),
      {
        search: lead.email,
        lead_category: lead.lead_category,
      },
    );

    const rows = pipeline.locator('tbody tr');

    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(lead.name);
  });

  test('filters leads by temperature', async ({ page, api }) => {
    const lead = await createUiTestLead(api, {
      budget: '25k_plus',
      system_maturity: 'established',
    });

    expect(lead.lead_temperature).toBe('hot');

    const pipeline = await openLeadPipeline(page);
    const searchInput = page.getByLabel(
      'Search leads by name, email or company',
    );
    const temperatureFilter = page.getByLabel('Filter leads by temperature');

    await waitForLeadListResponse(page, () => searchInput.fill(lead.email), {
      search: lead.email,
    });

    await waitForLeadListResponse(
      page,
      () => temperatureFilter.selectOption(lead.lead_temperature),
      {
        search: lead.email,
        lead_temperature: lead.lead_temperature,
      },
    );

    const rows = pipeline.locator('tbody tr');

    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(lead.name);
  });

  test('combines search and all three filters', async ({ page, api }) => {
    const lead = await createUiTestLead(api, {
      budget: '25k_plus',
      system_maturity: 'established',
    });

    const pipeline = await openLeadPipeline(page);

    const searchInput = page.getByLabel(
      'Search leads by name, email or company',
    );
    const statusFilter = page.getByLabel('Filter leads by status');
    const categoryFilter = page.getByLabel('Filter leads by category');
    const temperatureFilter = page.getByLabel('Filter leads by temperature');

    await waitForLeadListResponse(page, () => searchInput.fill(lead.email), {
      search: lead.email,
    });

    await waitForLeadListResponse(
      page,
      () => statusFilter.selectOption(lead.status),
      {
        search: lead.email,
        status: lead.status,
      },
    );

    await waitForLeadListResponse(
      page,
      () => categoryFilter.selectOption(lead.lead_category),
      {
        search: lead.email,
        status: lead.status,
        lead_category: lead.lead_category,
      },
    );

    await waitForLeadListResponse(
      page,
      () => temperatureFilter.selectOption(lead.lead_temperature),
      {
        search: lead.email,
        status: lead.status,
        lead_category: lead.lead_category,
        lead_temperature: lead.lead_temperature,
      },
    );

    const rows = pipeline.locator('tbody tr');

    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(lead.name);
    await expect(rows.first()).toContainText(lead.email);
  });

  test('clears all filters and restores the lead list', async ({
    page,
    api,
  }) => {
    const lead = await createUiTestLead(api, {
      budget: '25k_plus',
      system_maturity: 'established',
    });

    const pipeline = await openLeadPipeline(page);

    const searchInput = page.getByLabel(
      'Search leads by name, email or company',
    );
    const statusFilter = page.getByLabel('Filter leads by status');
    const categoryFilter = page.getByLabel('Filter leads by category');
    const temperatureFilter = page.getByLabel('Filter leads by temperature');

    await waitForLeadListResponse(page, () => searchInput.fill(lead.email), {
      search: lead.email,
    });

    await waitForLeadListResponse(
      page,
      () => statusFilter.selectOption(lead.status),
      {
        search: lead.email,
        status: lead.status,
      },
    );

    await waitForLeadListResponse(
      page,
      () => categoryFilter.selectOption(lead.lead_category),
      {
        search: lead.email,
        status: lead.status,
        lead_category: lead.lead_category,
      },
    );

    await waitForLeadListResponse(
      page,
      () => temperatureFilter.selectOption(lead.lead_temperature),
      {
        search: lead.email,
        status: lead.status,
        lead_category: lead.lead_category,
        lead_temperature: lead.lead_temperature,
      },
    );

    await expect(pipeline.locator('tbody tr')).toHaveCount(1);

    // Clearing all filters sends a request without query parameters.
    await waitForLeadListResponse(
      page,
      () =>
        page
          .getByRole('button', {
            name: 'Clear all filters',
            exact: true,
          })
          .click(),
      {},
    );

    await expect(searchInput).toHaveValue('');
    await expect(statusFilter).toHaveValue('all');
    await expect(categoryFilter).toHaveValue('all');
    await expect(temperatureFilter).toHaveValue('all');

    await expect(pipeline.locator('tbody tr').first()).toBeVisible();
  });
});
