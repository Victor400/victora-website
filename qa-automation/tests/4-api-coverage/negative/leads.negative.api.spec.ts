import { test, expect } from '../../../fixtures/fixtures';

test.describe('Lead Negative API', () => {
  test('missing name returns a validation error', async ({ api }) => {
    const response = await api.createLead({
      unexpected_field: 'invalid',
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body).toHaveProperty('success', false);
    expect(body.message).toContain('Name is required');
  });
});
