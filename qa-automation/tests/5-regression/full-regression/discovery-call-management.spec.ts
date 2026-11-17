import { test, expect } from '../../../fixtures/fixtures';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

test.describe('Discovery Call Management Regression', () => {
  test('management fields persist after update and fresh API read', async ({
    anonymousApi,
    authenticatedApi,
  }) => {
    // STEP 1: Create an isolated discovery-call booking anonymously.
    const payload = {
      ...validDiscoveryCallPayload(uniqueEmail('management-regression')),
      scheduled_at: '2027-01-15T10:00:00Z',
    };

    const createResponse = await anonymousApi.createDiscoveryCall(payload);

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

    expect(createdBooking.id).toEqual(expect.any(Number));
    expect(createdBooking.id).toBeGreaterThan(0);

    const bookingId = createdBooking.id;

    // STEP 2: Update the management fields using an authenticated session.
    const managementPayload = {
      call_outcome: 'needs_proposal',
      summary: 'Regression test proposal summary',
      follow_up_required: true,
      follow_up_date: '2027-01-20',
      follow_up_notes: 'Review the proposal with the client',
      next_stage: 'send_proposal',
    };

    const updateResponse = await authenticatedApi.updateDiscoveryCallManagement(
      bookingId,
      managementPayload,
    );

    const updateText = await updateResponse.text();

    expect(
      updateResponse.status(),
      'The authenticated management endpoint should accept the update',
    ).toBe(200);

    const updateBody = JSON.parse(updateText);

    expect(updateBody).toHaveProperty('success', true);
    expect(updateBody.booking).toMatchObject(managementPayload);

    // STEP 3: Fetch the bookings again through the authenticated API.
    const freshResponse = await authenticatedApi.getDiscoveryCalls();
    const freshText = await freshResponse.text();

    expect(
      freshResponse.status(),
      'The authenticated discovery-call list should be accessible',
    ).toBe(200);

    const freshBody = JSON.parse(freshText);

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
  });
});
