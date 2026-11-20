import { test, expect } from '../../../fixtures/fixtures';
import { API_BASE_URL } from '../../../api/apiClient';

test.describe('Backend smoke tests', () => {
  test('Django CSRF endpoint responds successfully', async ({
    anonymousRequest,
  }) => {
    const response = await anonymousRequest.get(`${API_BASE_URL}/auth/csrf/`, {
      headers: {
        Accept: 'application/json',
      },
    });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();

    expect(body).toHaveProperty('csrfToken');
    expect(typeof body.csrfToken).toBe('string');
    expect(body.csrfToken.length).toBeGreaterThan(0);

    const cookies = await anonymousRequest.storageState();

    expect(
      cookies.cookies.some((cookie) => cookie.name === 'csrftoken'),
    ).toBe(true);
  });
});