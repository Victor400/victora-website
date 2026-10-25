import { test, expect } from '../../../fixtures/fixtures';

import {
  uniqueEmail,
  validDiscoveryCallPayload,
  validLeadPayload,
} from '../../../api/testData';

test.describe('Discovery Call POST API', () => {
  test('valid public discovery call submission returns 201 and expected response structure', async ({
    anonymousApi,
  }) => {
    const email = uniqueEmail('discovery-valid');
    const payload = validDiscoveryCallPayload(email);

    const response = await anonymousApi.createDiscoveryCall(payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.id).toEqual(expect.any(Number));
    expect(body.id).toBeGreaterThan(0);

    expect(body.lead).toEqual(expect.any(Number));
    expect(body.lead).toBeGreaterThan(0);
    expect(body).toHaveProperty('lead_name', payload.name);
    expect(body).toHaveProperty('lead_email', payload.email);

    expect(body).toMatchObject({
      scheduled_at: payload.scheduled_at,
      duration_minutes: payload.duration_minutes,
      meeting_type: payload.meeting_type,
      notes: payload.notes,
      timezone: payload.timezone,
    });

    expect(body.status).toEqual(expect.any(String));
    expect(body.status.length).toBeGreaterThan(0);

    expect(body.formatted_scheduled_at).toEqual(expect.any(String));
    expect(body.formatted_scheduled_at.length).toBeGreaterThan(0);
  });

  test('anonymous user cannot book against an existing CRM lead', async ({
    anonymousApi,
  }) => {
    const leadPayload = validLeadPayload();

    // Create a lead for the security test.
    const leadResponse = await anonymousApi.createLead(leadPayload);

    expect(leadResponse.status()).toBe(201);

    const leadBody = await leadResponse.json();

    expect(leadBody.lead.id).toEqual(expect.any(Number));
    expect(leadBody.lead.id).toBeGreaterThan(0);

    const leadId = leadBody.lead.id;

    const discoveryPayload = {
      scheduled_at: '2027-01-16T11:00:00Z',
      duration_minutes: 45,
      meeting_type: 'google_meet',
      notes: 'Anonymous attempt against an existing lead',
      timezone: 'Europe/London',
      lead: leadId,
    };

    const response = await anonymousApi.createDiscoveryCall(discoveryPayload);

    expect(response.status()).toBe(403);

    const body = await response.json();

    expect(body).toHaveProperty(
      'detail',
      'Authentication is required to book against an existing CRM lead.',
    );

    // A rejected booking should not return successful booking data.
    expect(body).not.toHaveProperty('id');
    expect(body).not.toHaveProperty('lead_name');
    expect(body).not.toHaveProperty('lead_email');
  });
});
