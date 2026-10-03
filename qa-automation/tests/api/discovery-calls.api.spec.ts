import { test, expect } from '@playwright/test';

import { createApiClient } from '../../api/apiClient';
import {
  uniqueEmail,
  validDiscoveryCallPayload,
  validLeadPayload,
} from '../../api/testData';

test.describe('Discovery Call API', () => {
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

  test('valid discovery call submission returns 201 and expected response structure', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const email = uniqueEmail('discovery-valid');
    const payload = validDiscoveryCallPayload(email);

    const response = await api.createDiscoveryCall(payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('lead');
    expect(body).toHaveProperty('lead_name', payload.name);
    expect(body).toHaveProperty('lead_email', payload.email);

    expect(body).toMatchObject({
      scheduled_at: payload.scheduled_at,
      duration_minutes: payload.duration_minutes,
      meeting_type: payload.meeting_type,
      notes: payload.notes,
      timezone: payload.timezone,
    });

    expect(body).toHaveProperty('status');
    expect(body).toHaveProperty('formatted_scheduled_at');
  });

  test('discovery call can be created against an existing lead', async ({
    request,
  }) => {
    const api = createApiClient(request);

    const leadPayload = validLeadPayload();

    const leadResponse = await api.createLead(leadPayload);

    expect(leadResponse.status()).toBe(201);

    const leadBody = await leadResponse.json();

    expect(leadBody).toHaveProperty('lead.id');

    const leadId = leadBody.lead.id;

    const discoveryPayload = {
      scheduled_at: '2027-01-16T11:00:00Z',
      duration_minutes: 45,
      meeting_type: 'google_meet',
      notes: 'Discovery call against existing lead',
      timezone: 'Europe/London',
      lead: leadId,
    };

    const response = await api.createDiscoveryCall(discoveryPayload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('lead', leadId);
    expect(body).toHaveProperty('lead_name', leadPayload.name);
    expect(body).toHaveProperty('lead_email', leadPayload.email);

    expect(body).toMatchObject({
      scheduled_at: discoveryPayload.scheduled_at,
      duration_minutes: discoveryPayload.duration_minutes,
      meeting_type: discoveryPayload.meeting_type,
      notes: discoveryPayload.notes,
      timezone: discoveryPayload.timezone,
    });
  });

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

    const payload = validDiscoveryCallPayload(
      'not-a-valid-discovery-email',
    );

    const response = await api.createDiscoveryCall(payload);

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('email');
  });

  test('invalid meeting type returns validation error', async ({
    request,
  }) => {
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

    const payload = validDiscoveryCallPayload(
      uniqueEmail('invalid-duration'),
    );

    const response = await api.createDiscoveryCall({
      ...payload,
      duration_minutes: -10,
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('duration_minutes');
  });

  test('invalid payload returns structured API error', async ({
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

  test('discovery call availability endpoint returns a valid response', async ({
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