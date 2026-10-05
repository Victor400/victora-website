import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';
import { validLeadPayload } from '../../../api/testData';

test.describe('Lead POST API', () => {
  test('valid lead submission returns 201 and expected response structure', async ({
    request,
  }) => {
    const api = createApiClient(request);
    const payload = validLeadPayload();

    const response = await api.createLead(payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('success', true);
    expect(body).toHaveProperty('created', true);
    expect(body).toHaveProperty('message', 'Lead created successfully.');
    expect(body).toHaveProperty('lead');

    expect(body.lead).toMatchObject({
      name: payload.name,
      email: payload.email,
      company: payload.company,
      service: payload.service,
      system_type: payload.system_type,
      timeline: payload.timeline,
      budget: payload.budget,
      challenge: payload.challenge,
    });

    expect(body.lead).toHaveProperty('id');
    expect(body.lead).toHaveProperty('created_at');
    expect(body.lead).toHaveProperty('updated_at');
    expect(body.lead).toHaveProperty('status');
    expect(body.lead).toHaveProperty('lead_score');
  });
});
