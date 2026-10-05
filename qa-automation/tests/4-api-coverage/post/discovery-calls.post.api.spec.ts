import { test, expect } from '@playwright/test';

import { createApiClient } from '../../../api/apiClient';
import {
  uniqueEmail,
  validDiscoveryCallPayload,
  validLeadPayload,
} from '../../../api/testData';

test.describe('Discovery Call POST API', () => {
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
});
