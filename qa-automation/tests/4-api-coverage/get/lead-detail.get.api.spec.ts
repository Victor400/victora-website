import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';

test.describe('Lead Detail GET API', () => {
  test('GET lead detail returns 200 and expected response structure', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.getLeadDetail(15);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('success', true);
    expect(body).toHaveProperty('lead');

    expect(body.lead).toMatchObject({
      id: 15,
      name: 'James Sharp',
      email: 'james-sharp@samsung.com',
      company: 'Samsung',
    });

    expect(body.lead).toHaveProperty('website');
    expect(body.lead).toHaveProperty('service');
    expect(body.lead).toHaveProperty('system_type');
    expect(body.lead).toHaveProperty('company_size');
    expect(body.lead).toHaveProperty('system_maturity');
    expect(body.lead).toHaveProperty('timeline');
    expect(body.lead).toHaveProperty('budget');
    expect(body.lead).toHaveProperty('challenge');
    expect(body.lead).toHaveProperty('lead_score');
    expect(body.lead).toHaveProperty('lead_temperature');
    expect(body.lead).toHaveProperty('lead_category');
    expect(body.lead).toHaveProperty('status');
    expect(body.lead).toHaveProperty('created_at');
    expect(body.lead).toHaveProperty('updated_at');
  });
});
