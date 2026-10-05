import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

test.describe('Discovery Call Validation API', () => {
  test('missing email and lead returns validation error', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const response = await api.createDiscoveryCall({
      name: 'Missing Email Discovery Test',
      company: 'Victora QA Test',
      scheduled_at: '2027-01-17T10:00:00Z',
      duration_minutes: 30,
      meeting_type: 'google_meet',
      notes: 'Missing email negative test',
      timezone: 'Europe/London',
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('email');
  });

  test('invalid email returns validation error', async ({ request }) => {
    const api = createApiClient(request);

    const payload = validDiscoveryCallPayload('not-a-valid-discovery-email');

    const response = await api.createDiscoveryCall(payload);

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('email');
  });

  test('invalid meeting type returns validation error', async ({ request }) => {
    const api = createApiClient(request);

    const payload = validDiscoveryCallPayload(
      uniqueEmail('invalid-meeting-type'),
    );

    const response = await api.createDiscoveryCall({
      ...payload,
      meeting_type: 'invalid_meeting_type',
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('meeting_type');
  });

  test('invalid duration returns validation error', async ({ request }) => {
    const api = createApiClient(request);

    const payload = validDiscoveryCallPayload(uniqueEmail('invalid-duration'));

    const response = await api.createDiscoveryCall({
      ...payload,
      duration_minutes: -10,
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('duration_minutes');
  });
});
