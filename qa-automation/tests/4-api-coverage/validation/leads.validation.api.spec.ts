import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';
import { uniqueEmail, validLeadPayload } from '../../../api/testData';

test.describe('Lead Validation API', () => {
  test('missing required fields return validation error', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.createLead({
      name: 'Missing Fields Test',
      email: uniqueEmail('missing-fields'),
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('success', false);
  });

  test('invalid email returns validation error', async ({ request }) => {
    const api = createApiClient(request);

    const payload = {
      ...validLeadPayload(),
      email: 'not-a-valid-email',
    };

    const response = await api.createLead(payload);

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('success', false);
  });

  test('invalid service choice returns validation error', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const payload = {
      ...validLeadPayload(),
      email: uniqueEmail('invalid-service'),
      service: 'invalid_service',
    };

    const response = await api.createLead(payload);

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('success', false);
  });
});
