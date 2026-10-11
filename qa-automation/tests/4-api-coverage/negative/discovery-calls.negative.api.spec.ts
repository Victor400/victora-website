import { test, expect } from '@playwright/test';
import { API_BASE_URL, createApiClient } from '../../../api/apiClient';

test.describe('Discovery Call Negative API', () => {
  test('unexpected payload returns structured API error', async ({
    playwright,
  }) => {
    const anonymousRequest = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      const api = createApiClient(anonymousRequest);

      const response = await api.createDiscoveryCall({
        unexpected_field: 'invalid',
      });

      expect(response.status()).toBe(400);

      const body = await response.json();
      expect(body).not.toBeNull();
      expect(typeof body).toBe('object');
    } finally {
      await anonymousRequest.dispose();
    }
  });

  test('anonymous user cannot list discovery calls', async ({ playwright }) => {
    const anonymousRequest = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      const response = await anonymousRequest.get('/api/discovery-calls/', {
        headers: { Accept: 'application/json' },
      });

      expect([401, 403]).toContain(response.status());
    } finally {
      await anonymousRequest.dispose();
    }
  });
});
