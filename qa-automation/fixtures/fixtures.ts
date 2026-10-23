import { test as base, expect } from '@playwright/test';
import { createApiClient } from '../api/apiClient';

type TestFixtures = {
  api: ReturnType<typeof createApiClient>;
};

export const test = base.extend<TestFixtures>({
  api: async ({ request }, use) => {
    const api = createApiClient(request);
    await use(api);
  },
});

export { expect };
