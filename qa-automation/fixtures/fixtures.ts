import { test as base, expect } from '@playwright/test';
import { API_BASE_URL, createApiClient } from '../api/apiClient';

type ApiClient = ReturnType<typeof createApiClient>;

type TestFixtures = {
  api: ApiClient;
  authenticatedApi: ApiClient;
  anonymousApi: ApiClient;
  anonymousRequest: import('@playwright/test').APIRequestContext;
};

export const test = base.extend<TestFixtures>({
  api: async ({ request }, use) => {
    const api = createApiClient(request);
    await use(api);
  },

  authenticatedApi: async ({ page }, use) => {
    // Uses the authenticated browser context and its session cookies.
    const api = createApiClient(page.request);
    await use(api);
  },

  anonymousRequest: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({
      baseURL: API_BASE_URL,
      storageState: { cookies: [], origins: [] },
    });

    try {
      await use(request);
    } finally {
      await request.dispose();
    }
  },

  anonymousApi: async ({ anonymousRequest }, use) => {
    const api = createApiClient(anonymousRequest);
    await use(api);
  },
});

export { expect };
