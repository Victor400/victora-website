import { test, expect } from '@playwright/test';
import { env } from 'node:process';

const API_BASE_URL = env.API_BASE_URL || 'http://127.0.0.1:8000';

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
      const response = await anonymousRequest.get('/api/auth/me/', {
        headers: {
          Accept: 'application/json',
        },
      });

      console.log('UNAUTHENTICATED STATUS:', response.status());
      console.log('UNAUTHENTICATED BODY:', await response.text());

      expect([401, 403]).toContain(response.status());
    } finally {
      await anonymousRequest.dispose();
    }
  });

  test('authenticated request to auth endpoint returns current user', async ({
    playwright,
  }) => {
    const { username, password } = requireCrmCredentials();

    const authenticatedRequest = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      // First obtain the CSRF cookie and token.
      const csrfResponse = await authenticatedRequest.get('/api/auth/csrf/', {
        headers: { Accept: 'application/json' },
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

      console.log('LOGIN STATUS:', loginResponse.status());
      expect(loginResponse.status()).toBe(200);

      const loginBody = await loginResponse.json();
      expect(loginBody.success).toBe(true);

      // The login session cookie should be retained for this request.
      const meResponse = await authenticatedRequest.get('/api/auth/me/', {
        headers: { Accept: 'application/json' },
      });

      expect(meResponse.status()).toBe(200);

      const meBody = await meResponse.json();
      expect(meBody.success).toBe(true);
      expect(meBody.user).toHaveProperty('id');
      expect(meBody.user.username).toBe(username);
      expect(meBody.user).toHaveProperty('email');
    } finally {
      await authenticatedRequest.dispose();
    }
  });
});
