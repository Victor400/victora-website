import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';

test.describe('Discovery Call Negative API', () => {
  test('unexpected payload returns structured API error', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.createDiscoveryCall({
      unexpected_field: 'invalid',
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(typeof body).toBe('object');
    expect(body).not.toBeNull();
  });
});
