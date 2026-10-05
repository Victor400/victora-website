import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';

test.describe('Lead Negative API', () => {
  test('unexpected payload returns structured API error', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.createLead({
      unexpected_field: 'invalid',
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('success', false);
  });
});
