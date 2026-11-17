import { test, expect } from '../../../fixtures/fixtures';
import { validLeadPayload, uniqueTestId } from '../../../api/testData';
import { createApiClient } from '../../../api/apiClient';

type ApiClient = ReturnType<typeof createApiClient>;

async function createTestLead(
  api: ApiClient,
  overrides: Record<string, unknown> = {},
) {
  const payload = {
    ...validLeadPayload(),
    ...overrides,
    name: uniqueTestId('lead'),
    company: uniqueTestId('company'),
  };

  const response = await api.createLead(payload);

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.success).toBe(true);
  expect(body.lead).toBeDefined();

  return body.lead;
}

test.describe('CRM Lead List GET API', () => {
  test('unauthenticated users cannot retrieve the CRM lead list', async ({
    anonymousApi,
  }) => {
    const response = await anonymousApi.getLeadList();

    expect(response.status()).toBe(403);
  });

  test('GET CRM lead list returns the expected response structure', async ({
    authenticatedApi,
    api,
  }) => {
    const lead = await createTestLead(api);

    const response = await authenticatedApi.getLeadList();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('success', true);
    expect(body).toHaveProperty('count');
    expect(body).toHaveProperty('leads');
    expect(Array.isArray(body.leads)).toBe(true);

    expect(body.leads.some((item: { id: number }) => item.id === lead.id)).toBe(
      true,
    );

    expect(body.count).toBe(body.leads.length);
  });

  test('search finds leads by name, email and company', async ({
    authenticatedApi,
    api,
  }) => {
    const lead = await createTestLead(api);

    const searchTerms = [lead.name, lead.email, lead.company];

    for (const search of searchTerms) {
      const response = await authenticatedApi.getLeadList({ search });

      expect(response.status()).toBe(200);

      const body = await response.json();

      expect(
        body.leads.some((item: { id: number }) => item.id === lead.id),
      ).toBe(true);
    }
  });

  test('search is case-insensitive', async ({ authenticatedApi, api }) => {
    const lead = await createTestLead(api);

    const response = await authenticatedApi.getLeadList({
      search: lead.name.toUpperCase(),
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.leads.some((item: { id: number }) => item.id === lead.id)).toBe(
      true,
    );
  });

  test('filters leads by status', async ({ authenticatedApi, api }) => {
    const lead = await createTestLead(api);

    const response = await authenticatedApi.getLeadList({
      status: lead.status,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.leads.some((item: { id: number }) => item.id === lead.id)).toBe(
      true,
    );

    expect(
      body.leads.every(
        (item: { status: string }) => item.status === lead.status,
      ),
    ).toBe(true);
  });

  test('filters leads by category and temperature', async ({
    authenticatedApi,
    api,
  }) => {
    const coldLead = await createTestLead(api);

    const warmLead = await createTestLead(api, {
      budget: '10_25k',
    });

    const hotLead = await createTestLead(api, {
      budget: '25k_plus',
      system_maturity: 'established',
    });

    expect(coldLead.lead_temperature).toBe('cold');
    expect(coldLead.lead_category).toBe('low_priority');

    expect(warmLead.lead_temperature).toBe('warm');
    expect(warmLead.lead_category).toBe('medium_priority');

    expect(hotLead.lead_temperature).toBe('hot');
    expect(hotLead.lead_category).toBe('qualified_opportunity');

    const temperatureResponse = await authenticatedApi.getLeadList({
      lead_temperature: 'hot',
    });

    expect(temperatureResponse.status()).toBe(200);

    const temperatureBody = await temperatureResponse.json();

    expect(
      temperatureBody.leads.some(
        (item: { id: number }) => item.id === hotLead.id,
      ),
    ).toBe(true);

    expect(
      temperatureBody.leads.every(
        (item: { lead_temperature: string }) => item.lead_temperature === 'hot',
      ),
    ).toBe(true);

    const categoryResponse = await authenticatedApi.getLeadList({
      lead_category: 'qualified_opportunity',
    });

    expect(categoryResponse.status()).toBe(200);

    const categoryBody = await categoryResponse.json();

    expect(
      categoryBody.leads.some((item: { id: number }) => item.id === hotLead.id),
    ).toBe(true);

    expect(
      categoryBody.leads.every(
        (item: { lead_category: string }) =>
          item.lead_category === 'qualified_opportunity',
      ),
    ).toBe(true);
  });

  test('combines search, status, category and temperature filters', async ({
    authenticatedApi,
    api,
  }) => {
    const lead = await createTestLead(api, {
      budget: '25k_plus',
      system_maturity: 'established',
    });

    const response = await authenticatedApi.getLeadList({
      search: lead.email,
      status: lead.status,
      lead_category: lead.lead_category,
      lead_temperature: lead.lead_temperature,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.count).toBe(1);
    expect(body.leads).toHaveLength(1);

    expect(body.leads[0]).toMatchObject({
      id: lead.id,
      email: lead.email,
      status: lead.status,
      lead_category: 'qualified_opportunity',
      lead_temperature: 'hot',
    });
  });
});
