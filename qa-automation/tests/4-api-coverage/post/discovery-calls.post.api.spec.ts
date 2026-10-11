import { test, expect } from '@playwright/test';

import { API_BASE_URL, createApiClient } from '../../../api/apiClient';
import {
  uniqueEmail,
  validDiscoveryCallPayload,
  validLeadPayload,
} from '../../../api/testData';

test.describe('Discovery Call POST API', () => {
  test('valid public discovery call submission returns 201 and expected response structure', async ({
    playwright,
  }) => {
    const anonymousRequest = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: {
        cookies: [],
        origins: [],
      },
    });

    try {
      const api = createApiClient(anonymousRequest);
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
    } finally {
      await anonymousRequest.dispose();
    }
  });

  test('anonymous user cannot book against an existing CRM lead', async ({
    playwright,
  }) => {
    const anonymousRequest = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: {
        cookies: [],
        origins: [],
      },
    });

    try {
      const api = createApiClient(anonymousRequest);
      const leadPayload = validLeadPayload();

      // Create a lead for the security test.
      const leadResponse = await api.createLead(leadPayload);

      expect(leadResponse.status()).toBe(201);

      const leadBody = await leadResponse.json();
      expect(leadBody).toHaveProperty('lead.id');

      const leadId = leadBody.lead.id;

      const discoveryPayload = {
        scheduled_at: '2027-01-16T11:00:00Z',
        duration_minutes: 45,
        meeting_type: 'google_meet',
        notes: 'Anonymous attempt against an existing lead',
        timezone: 'Europe/London',
        lead: leadId,
      };

      const response = await api.createDiscoveryCall(discoveryPayload);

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
    } finally {
      await anonymousRequest.dispose();
    }
  });
});
