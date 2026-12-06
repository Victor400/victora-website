import { test, expect } from '../../../fixtures/fixtures';
import { isValidDateString } from '../../../helpers/utils/dateUtils';

test.describe('Discovery Call GET API', () => {
  test('GET discovery calls returns 200 and expected response structure', async ({
    api,
  }) => {
    const response = await api.getDiscoveryCalls();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBe(true);

    for (const call of body) {
      expect(call).toHaveProperty('id');
      expect(call).toHaveProperty('lead');
      expect(call).toHaveProperty('scheduled_at');
      expect(call).toHaveProperty('duration_minutes');
      expect(call).toHaveProperty('meeting_type');
      expect(call).toHaveProperty('status');
      expect(call).toHaveProperty('timezone');

      expect(typeof call.id).toBe('number');
      expect(typeof call.duration_minutes).toBe('number');
      expect(typeof call.scheduled_at).toBe('string');
      expect(typeof call.meeting_type).toBe('string');
      expect(typeof call.status).toBe('string');
      expect(typeof call.timezone).toBe('string');
    }
  });

  test('GET discovery call availability returns the expected response structure', async ({
    api,
  }) => {
    const response = await api.getDiscoveryCallAvailability();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toHaveProperty('available_slots');
    expect(body).toHaveProperty('working_days');
    expect(body).toHaveProperty('working_hours');
    expect(body).toHaveProperty('booking_window_days');
    expect(body).toHaveProperty('timezone');

    expect(Array.isArray(body.available_slots)).toBe(true);
    expect(body.working_days).toBe('Monday to Friday');
    expect(body.working_hours).toEqual([9, 10, 11, 13, 14, 15, 16]);
    expect(body.booking_window_days).toBe(31);
    expect(body.timezone).toBe('Europe/London');

    for (const slot of body.available_slots) {
      expect(typeof slot).toBe('string');
      expect(isValidDateString(slot)).toBe(true);
    }
  });
});
