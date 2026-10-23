import { test, expect } from '@playwright/test';
import { API_BASE_URL, createApiClient } from '../../../api/apiClient';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

test.describe('Discovery Call Management Regression', () => {
  test('management fields persist after update and fresh API read', async ({
    playwright,
    page,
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

      // STEP 1: Create an isolated discovery-call booking.
      const payload = {
        ...validDiscoveryCallPayload(uniqueEmail('management-regression')),
        scheduled_at: '2027-01-15T10:00:00Z',
      };

      const createResponse = await api.createDiscoveryCall(payload);

      if (createResponse.status() !== 201) {
        console.log(
          'Booking creation response:',
          createResponse.status(),
          await createResponse.text(),
        );
      }

      expect(
        createResponse.status(),
        'A new public discovery-call booking should be created',
      ).toBe(201);

      const createdBooking = await createResponse.json();
      expect(createdBooking.id).toBeTruthy();

      const bookingId = createdBooking.id;

      // STEP 2: Update the management fields.
      const managementPayload = {
        call_outcome: 'needs_proposal',
        summary: 'Regression test proposal summary',
        follow_up_required: true,
        follow_up_date: '2027-01-20',
        follow_up_notes: 'Review the proposal with the client',
        next_stage: 'send_proposal',
      };

      const updateResponse = await api.updateDiscoveryCallManagement(
        bookingId,
        managementPayload,
      );

      expect(
        updateResponse.status(),
        'The management endpoint should accept the partial update',
      ).toBe(200);

      const updateBody = await updateResponse.json();

      expect(updateBody).toHaveProperty('success', true);
      expect(updateBody.booking).toMatchObject(managementPayload);

      // STEP 3: Fetch the bookings again using the authenticated CRM session.
      const authenticatedApi = createApiClient(page.request);
      const freshResponse = await authenticatedApi.getDiscoveryCalls();

      expect(freshResponse.status()).toBe(200);

      const freshBody = await freshResponse.json();
      expect(Array.isArray(freshBody)).toBeTruthy();

      const savedBooking = freshBody.find(
        (booking: { id: number | string }) =>
          String(booking.id) === String(bookingId),
      );

      expect(
        savedBooking,
        'The updated booking should appear in a fresh discovery-call list',
      ).toBeTruthy();

      expect(savedBooking).toMatchObject(managementPayload);
    } finally {
      await anonymousRequest.dispose();
    }
  });
});
