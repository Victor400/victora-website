import { test, expect } from '../../../fixtures/fixtures';
import { API_BASE_URL } from '../../../api/apiClient';
import { env } from 'node:process';

const API_ROOT_URL = API_BASE_URL.replace(/\/api\/?$/, '');

function requireCrmCredentials(): {
  username: string;
  password: string;
} {
  const username = env.CRM_USERNAME;
  const password = env.CRM_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'CRM_USERNAME and CRM_PASSWORD environment variables are required to run API authentication tests.',
    );
  }

  return {
    username,
    password,
  };
}

test.describe('API Authentication', () => {
  test('unauthenticated request to auth endpoint is rejected', async ({
    anonymousRequest,
  }) => {
    const response = await anonymousRequest.get('/api/auth/me/', {
      headers: {
        Accept: 'application/json',
      },
    });

    expect([401, 403]).toContain(response.status());
  });

  test('authenticated request to auth endpoint returns current user', async ({
    playwright,
  }) => {
    const { username, password } = requireCrmCredentials();

    const authenticatedRequest = await playwright.request.newContext({
      baseURL: API_ROOT_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      // First obtain the CSRF cookie and token.
      const csrfResponse = await authenticatedRequest.get('/api/auth/csrf/', {
        headers: {
          Accept: 'application/json',
        },
      });

      expect(csrfResponse.status()).toBe(200);

      const csrfBody = await csrfResponse.json();
      expect(csrfBody.csrfToken).toBeTruthy();

      // Log in using the same context, cookie jar, and CSRF token.
      const loginResponse = await authenticatedRequest.post(
        '/api/auth/login/',
        {
          data: { username, password },
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfBody.csrfToken,
          },
        },
      );

      expect(loginResponse.status()).toBe(200);

      const loginBody = await loginResponse.json();
      expect(loginBody.success).toBe(true);
      expect(loginBody.user.username).toBe(username);
      expect(typeof loginBody.user.id).toBe('number');

      // The login session cookie should be retained for this request.
      const meResponse = await authenticatedRequest.get('/api/auth/me/', {
        headers: {
          Accept: 'application/json',
        },
      });

      expect(meResponse.status()).toBe(200);

      const meBody = await meResponse.json();
      expect(meBody.success).toBe(true);
      expect(meBody.user).toHaveProperty('id');
      expect(meBody.user.username).toBe(username);
      expect(meBody.user).toHaveProperty('email');
      expect(typeof meBody.user.id).toBe('number');
      expect(typeof meBody.user.is_staff).toBe('boolean');
      expect(typeof meBody.user.is_superuser).toBe('boolean');
    } finally {
      await authenticatedRequest.dispose();
    }
  });
});
