import { test, expect } from '@playwright/test';

import { API_BASE_URL, createApiClient } from '../../../api/apiClient';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

test.describe('Discovery Call Management Validation API', () => {
  test('rejects an invalid call outcome', async ({ playwright }) => {
    const request = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      const api = createApiClient(request);
      const payload = validDiscoveryCallPayload(
        uniqueEmail('invalid-call-outcome'),
      );

      const createResponse = await api.createDiscoveryCall(payload);
      const createText = await createResponse.text();

      expect(createResponse.status(), createText).toBe(201);

      const booking = JSON.parse(createText);

      const response = await api.updateDiscoveryCallManagement(booking.id, {
        call_outcome: 'invalid_outcome',
      });

      const responseText = await response.text();

      expect(response.status(), responseText).toBe(400);

      const body = JSON.parse(responseText);
      expect(body.errors).toHaveProperty('call_outcome');
    } finally {
      await request.dispose();
    }
  });

  test('rejects an invalid next stage', async ({ playwright }) => {
    const request = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      const api = createApiClient(request);
      const payload = validDiscoveryCallPayload(
        uniqueEmail('invalid-next-stage'),
      );

      const createResponse = await api.createDiscoveryCall(payload);
      const createText = await createResponse.text();

      expect(createResponse.status(), createText).toBe(201);

      const booking = JSON.parse(createText);

      const response = await api.updateDiscoveryCallManagement(booking.id, {
        next_stage: 'invalid_stage',
      });

      const responseText = await response.text();

      expect(response.status(), responseText).toBe(400);

      const body = JSON.parse(responseText);
      expect(body.errors).toHaveProperty('next_stage');
    } finally {
      await request.dispose();
    }
  });

  test('rejects a malformed follow-up date', async ({ playwright }) => {
    const request = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      const api = createApiClient(request);
      const payload = validDiscoveryCallPayload(
        uniqueEmail('invalid-follow-up-date'),
      );

      const createResponse = await api.createDiscoveryCall(payload);
      const createText = await createResponse.text();

      expect(createResponse.status(), createText).toBe(201);

      const booking = JSON.parse(createText);

      const response = await api.updateDiscoveryCallManagement(booking.id, {
        follow_up_date: 'not-a-date',
      });

      const responseText = await response.text();

      expect(response.status(), responseText).toBe(400);

      const body = JSON.parse(responseText);
      expect(body.errors).toHaveProperty('follow_up_date');
    } finally {
      await request.dispose();
    }
  });

  test('partial update preserves other management fields', async ({
    playwright,
  }) => {
    const request = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      const api = createApiClient(request);
      const payload = validDiscoveryCallPayload(
        uniqueEmail('partial-management-update'),
      );

      const createResponse = await api.createDiscoveryCall(payload);
      const createText = await createResponse.text();

      expect(createResponse.status(), createText).toBe(201);

      const booking = JSON.parse(createText);

      const initialManagement = {
        call_outcome: 'needs_proposal',
        summary: 'Initial API validation summary',
        follow_up_required: true,
        follow_up_date: '2027-01-20',
        follow_up_notes: 'Initial follow-up notes',
        next_stage: 'send_proposal',
      };

      const initialResponse = await api.updateDiscoveryCallManagement(
        booking.id,
        initialManagement,
      );

      const initialText = await initialResponse.text();

      expect(initialResponse.status(), initialText).toBe(200);

      const updateResponse = await api.updateDiscoveryCallManagement(
        booking.id,
        { summary: 'Updated summary only' },
      );

      const updateText = await updateResponse.text();

      expect(updateResponse.status(), updateText).toBe(200);

      const updateBody = JSON.parse(updateText);

      expect(updateBody.booking).toMatchObject({
        summary: 'Updated summary only',
        call_outcome: initialManagement.call_outcome,
        follow_up_required: initialManagement.follow_up_required,
        follow_up_date: initialManagement.follow_up_date,
        follow_up_notes: initialManagement.follow_up_notes,
        next_stage: initialManagement.next_stage,
      });
    } finally {
      await request.dispose();
    }
  });
});
