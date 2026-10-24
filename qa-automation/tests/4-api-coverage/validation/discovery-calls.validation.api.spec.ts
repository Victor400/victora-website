import { test, expect } from '../../../fixtures/fixtures';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

test.describe('Discovery Call Validation API', () => {
  test('missing email and lead returns validation error', async ({
    anonymousApi,
  }) => {
    const response = await anonymousApi.createDiscoveryCall({
      name: 'Missing Email Discovery Test',
      company: 'Victora QA Test',
      scheduled_at: '2027-01-17T10:00:00Z',
      duration_minutes: 30,
      meeting_type: 'google_meet',
      notes: 'Missing email negative test',
      timezone: 'Europe/London',
    });

    const responseText = await response.text();

    console.log('Discovery call validation diagnostic:', {
      test: 'missing email and lead',
      status: response.status(),
      body: responseText,
    });

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);
    expect(body).toHaveProperty('email');
  });

  test('invalid email returns validation error', async ({ anonymousApi }) => {
    const payload = validDiscoveryCallPayload('not-a-valid-discovery-email');

    const response = await anonymousApi.createDiscoveryCall(payload);
    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);
    expect(body).toHaveProperty('email');
  });

  test('invalid meeting type returns validation error', async ({
    anonymousApi,
  }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('invalid-meeting-type'),
    );

    const response = await anonymousApi.createDiscoveryCall({
      ...payload,
      meeting_type: 'invalid_meeting_type',
    });

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);
    expect(body).toHaveProperty('meeting_type');
  });

  test('invalid duration returns validation error', async ({
    anonymousApi,
  }) => {
    const payload = validDiscoveryCallPayload(uniqueEmail('invalid-duration'));

    const response = await anonymousApi.createDiscoveryCall({
      ...payload,
      duration_minutes: -10,
    });

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);
    expect(body).toHaveProperty('duration_minutes');
  });
});
