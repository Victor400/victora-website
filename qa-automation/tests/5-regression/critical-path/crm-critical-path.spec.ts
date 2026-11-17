import { test, expect } from '@playwright/test';
import { DashboardPage } from '../../../pages/DashboardPage';
import { DiscoveryCallsPage } from '../../../pages/DiscoveryCallsPage';

test.describe('CRM Critical Path Regression', () => {
  test('authenticated user can access the CRM dashboard and discovery calls', async ({
    page,
  }) => {
    const dashboard = new DashboardPage(page);
    const discoveryCalls = new DiscoveryCallsPage(page);

    // Step 1: Open the authenticated CRM dashboard.
    await page.goto('/crm');
    await dashboard.expectLoaded();
    await dashboard.expectQuickActions();

    // Step 2: Navigate to Discovery Calls.
    await dashboard.openDiscoveryCalls();
    await expect(page).toHaveURL(/\/crm\/discovery\/?$/);
    await discoveryCalls.expectLoaded();

    // Step 3: Return to the dashboard and verify it remains accessible.
    await page.goto('/crm');
    await dashboard.expectLoaded();
  });
});
