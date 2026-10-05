import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';

test.describe('Discovery Call GET API', () => {
  test('GET discovery calls returns 200 and expected response structure', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.getDiscoveryCalls();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();

    if (body.length > 0) {
      expect(body[0]).toHaveProperty('id');
      expect(body[0]).toHaveProperty('lead');
      expect(body[0]).toHaveProperty('scheduled_at');
      expect(body[0]).toHaveProperty('duration_minutes');
      expect(body[0]).toHaveProperty('meeting_type');
      expect(body[0]).toHaveProperty('status');
      expect(body[0]).toHaveProperty('timezone');
    }
  });

  test('GET discovery call availability returns a valid response', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.getDiscoveryCallAvailability();

    expect([200, 400]).toContain(response.status());

    const body = await response.json();

    expect(typeof body).toBe('object');
    expect(body).not.toBeNull();
  });
});