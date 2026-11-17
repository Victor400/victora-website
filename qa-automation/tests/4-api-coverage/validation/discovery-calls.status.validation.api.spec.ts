import { test, expect } from '../../../fixtures/fixtures';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

test.describe('Discovery Call Status API', () => {
  test('rejects an anonymous status update', async ({ anonymousApi }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('anonymous-status-update'),
    );

    const createResponse = await anonymousApi.createDiscoveryCall(payload);
    const createText = await createResponse.text();

    expect(createResponse.status(), createText).toBe(201);

    const booking = JSON.parse(createText);

    expect(booking.id).toEqual(expect.any(Number));
    expect(booking.id).toBeGreaterThan(0);

    const response = await anonymousApi.updateDiscoveryCallStatus(
      booking.id,
      'completed',
    );

    expect(response.status(), await response.text()).toBe(403);
  });

  test('allows an authenticated status update', async ({
    anonymousApi,
    authenticatedApi,
  }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('authenticated-status-update'),
    );

    const createResponse = await anonymousApi.createDiscoveryCall(payload);
    const createText = await createResponse.text();

    expect(createResponse.status(), createText).toBe(201);

    const booking = JSON.parse(createText);

    expect(booking.id).toEqual(expect.any(Number));
    expect(booking.id).toBeGreaterThan(0);

    const response = await authenticatedApi.updateDiscoveryCallStatus(
      booking.id,
      'completed',
    );

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(200);
  });
});
