import { test, expect } from '../../../fixtures/fixtures';

test.describe('Discovery Call Negative API', () => {
  test('unexpected payload returns structured API error', async ({
    anonymousApi,
  }) => {
    const response = await anonymousApi.createDiscoveryCall({
      unexpected_field: 'invalid',
    });

    expect(response.status()).toBe(400);

    const body = await response.json();
    expect(body).not.toBeNull();
    expect(typeof body).toBe('object');
  });

  test('anonymous user cannot list discovery calls', async ({
    anonymousRequest,
  }) => {
    const response = await anonymousRequest.get('/api/discovery-calls/', {
      headers: { Accept: 'application/json' },
    });

    expect([401, 403]).toContain(response.status());
  });
});
