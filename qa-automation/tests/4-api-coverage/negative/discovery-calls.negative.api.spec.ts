import { test, expect } from '../../../fixtures/fixtures';

test.describe('Discovery Call Negative API', () => {
  test('booking without a lead or email returns a validation error', async ({
    anonymousApi,
  }) => {
    const response = await anonymousApi.createDiscoveryCall({
      name: 'Negative API Test',
      scheduled_at: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000,
      ).toISOString(),
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('email');
    expect(body.email).toContain(
      'Email is required when a lead ID is not supplied.',
    );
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
