import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';
import { validLeadPayload } from '../../../api/testData';

test.describe('Lead Detail GET API', () => {
  test('GET lead detail returns 200 and expected response structure', async ({
    request,
  }) => {
    const api = createApiClient(request);
    const payload = validLeadPayload();

    // Arrange: create a lead specifically for this test.
    const createResponse = await api.createLead(payload);

    expect(createResponse.status()).toBe(201);

    const createBody = await createResponse.json();

    expect(createBody).toHaveProperty('success', true);
    expect(createBody).toHaveProperty('lead');
    expect(createBody.lead.id).toBeDefined();

    const leadId = createBody.lead.id;

    // Act: retrieve the newly created lead.
    const response = await api.getLeadDetail(leadId);

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Assert: verify the response structure and lead data.
    expect(body).toHaveProperty('success', true);
    expect(body).toHaveProperty('lead');

    expect(body.lead).toMatchObject({
      id: leadId,
      name: payload.name,
      email: payload.email,
      company: payload.company,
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
