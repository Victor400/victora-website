import type { APIRequestContext } from '@playwright/test';

export interface CrmCredentials {
  username: string;
  password: string;
}

export async function authenticateApiRequest(
  request: APIRequestContext,
  credentials: CrmCredentials,
): Promise<string> {
  const csrfResponse = await request.get('/api/auth/csrf/', {
    headers: {
      Accept: 'application/json',
    },
  });

  if (csrfResponse.status() !== 200) {
    throw new Error(
      `Failed to obtain CSRF token: HTTP ${csrfResponse.status()}`,
    );
  }

  const csrfBody = await csrfResponse.json();
  const csrfToken = csrfBody.csrfToken;

  if (typeof csrfToken !== 'string' || !csrfToken) {
    throw new Error('The CSRF endpoint did not return a valid token.');
  }

  const loginResponse = await request.post('/api/auth/login/', {
    data: credentials,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
  });

  if (loginResponse.status() !== 200) {
    throw new Error(`API login failed: HTTP ${loginResponse.status()}`);
  }

  const loginBody = await loginResponse.json();

  if (loginBody.success !== true) {
    throw new Error('The API login response did not indicate success.');
  }

  return csrfToken;
}
