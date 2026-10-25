import { test, expect } from '../../../fixtures/fixtures';
import { uniqueEmail, validDiscoveryCallPayload } from '../../../api/testData';

const futureFollowUpDate = (daysAhead: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
};

test.describe('Discovery Call Management Validation API', () => {
  test('rejects an invalid call outcome', async ({ anonymousApi }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('invalid-call-outcome'),
    );

    const createResponse = await anonymousApi.createDiscoveryCall(payload);
    const createText = await createResponse.text();

    expect(createResponse.status(), createText).toBe(201);

    const booking = JSON.parse(createText);

    expect(booking.id).toEqual(expect.any(Number));
    expect(booking.id).toBeGreaterThan(0);

    const response = await anonymousApi.updateDiscoveryCallManagement(
      booking.id,
      {
        call_outcome: 'invalid_outcome',
      },
    );

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);

    expect(body.errors).toEqual(expect.any(Object));
    expect(body.errors).toHaveProperty('call_outcome');
  });

  test('rejects an invalid next stage', async ({ anonymousApi }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('invalid-next-stage'),
    );

    const createResponse = await anonymousApi.createDiscoveryCall(payload);
    const createText = await createResponse.text();

    expect(createResponse.status(), createText).toBe(201);

    const booking = JSON.parse(createText);

    expect(booking.id).toEqual(expect.any(Number));
    expect(booking.id).toBeGreaterThan(0);

    const response = await anonymousApi.updateDiscoveryCallManagement(
      booking.id,
      {
        next_stage: 'invalid_stage',
      },
    );

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);

    expect(body.errors).toEqual(expect.any(Object));
    expect(body.errors).toHaveProperty('next_stage');
  });

  test('rejects a malformed follow-up date', async ({ anonymousApi }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('invalid-follow-up-date'),
    );

    const createResponse = await anonymousApi.createDiscoveryCall(payload);
    const createText = await createResponse.text();

    expect(createResponse.status(), createText).toBe(201);

    const booking = JSON.parse(createText);

    expect(booking.id).toEqual(expect.any(Number));
    expect(booking.id).toBeGreaterThan(0);

    const response = await anonymousApi.updateDiscoveryCallManagement(
      booking.id,
      {
        follow_up_date: 'not-a-date',
      },
    );

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);

    expect(body.errors).toEqual(expect.any(Object));
    expect(body.errors).toHaveProperty('follow_up_date');
  });

  test('partial update preserves other management fields', async ({
    anonymousApi,
  }) => {
    const payload = validDiscoveryCallPayload(
      uniqueEmail('partial-management-update'),
    );

    const createResponse = await anonymousApi.createDiscoveryCall(payload);
    const createText = await createResponse.text();

    expect(createResponse.status(), createText).toBe(201);

    const booking = JSON.parse(createText);

    expect(booking.id).toEqual(expect.any(Number));
    expect(booking.id).toBeGreaterThan(0);

    const initialManagement = {
      call_outcome: 'needs_proposal',
      summary: 'Initial API validation summary',
      follow_up_required: true,
      follow_up_date: futureFollowUpDate(7),
      follow_up_notes: 'Initial follow-up notes',
      next_stage: 'send_proposal',
    };

    const initialResponse = await anonymousApi.updateDiscoveryCallManagement(
      booking.id,
      initialManagement,
    );

    const initialText = await initialResponse.text();

    expect(initialResponse.status(), initialText).toBe(200);

    const updateResponse = await anonymousApi.updateDiscoveryCallManagement(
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
  });
});
