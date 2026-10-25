import { test, expect } from '../../../fixtures/fixtures';
import { uniqueEmail, validLeadPayload } from '../../../api/testData';

test.describe('Lead Validation API', () => {
  test('missing required fields return validation errors', async ({ api }) => {
    const response = await api.createLead({
      name: 'Missing Fields Test',
      email: uniqueEmail('missing-fields'),
    });

    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);

    expect(body).toHaveProperty('success', false);
    expect(body.errors).toEqual(expect.any(Object));

    for (const field of ['service', 'timeline', 'budget', 'challenge']) {
      expect(body.errors).toHaveProperty(field);
      expect(body.errors[field]).toContain('This field is required.');
    }
  });

  test('invalid email returns validation error', async ({ api }) => {
    const payload = {
      ...validLeadPayload(),
      email: 'not-a-valid-email',
    };

    const response = await api.createLead(payload);
    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);

    expect(body).toHaveProperty('success', false);
    expect(body.errors).toEqual(expect.any(Object));
    expect(body.errors).toHaveProperty('email');
    expect(String(body.errors.email)).toMatch(/valid email/i);
  });

  test('invalid service choice returns validation error', async ({ api }) => {
    const payload = {
      ...validLeadPayload(),
      email: uniqueEmail('invalid-service'),
      service: 'invalid_service',
    };

    const response = await api.createLead(payload);
    const responseText = await response.text();

    expect(response.status(), responseText).toBe(400);

    const body = JSON.parse(responseText);

    expect(body).toHaveProperty('success', false);
    expect(body.errors).toEqual(expect.any(Object));
    expect(body.errors).toHaveProperty('service');
  });
});
