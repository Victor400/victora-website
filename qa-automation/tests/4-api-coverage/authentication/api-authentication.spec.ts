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
    request,
  }) => {
    const response = await request.get(`${API_BASE_URL}/api/auth/me/`);

    expect([401, 403]).toContain(response.status());
  });

  test('authenticated request to auth endpoint returns current user', async ({
    request,
  }) => {
    const { username, password } = requireCrmCredentials();

    const loginResponse = await request.post(
      `${API_BASE_URL}/api/auth/login/`,
      {
        data: {
          username,
          password,
        },
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    );

    expect(loginResponse.status()).toBe(200);

    const loginBody = await loginResponse.json();

    expect(loginBody).toHaveProperty('success', true);

    const meResponse = await request.get(`${API_BASE_URL}/api/auth/me/`, {
      headers: {
        Accept: 'application/json',
      },
    });

    expect(meResponse.status()).toBe(200);

    const meBody = await meResponse.json();

    expect(meBody).toHaveProperty('success', true);
    expect(meBody).toHaveProperty('user');

    expect(meBody.user).toHaveProperty('id');
    expect(meBody.user).toHaveProperty('username', username);
    expect(meBody.user).toHaveProperty('email');
  });
});
