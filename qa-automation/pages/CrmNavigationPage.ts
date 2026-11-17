import { expect, Page } from '@playwright/test';

export class CrmNavigationPage {
  constructor(private readonly page: Page) {}

  private get sidebar() {
    return this.page.locator('aside');
  }

  async openDashboard() {
    await this.sidebar.getByRole('link', { name: /Dashboard/i }).click();

    await expect(this.page).toHaveURL(/\/crm(?:#.*)?$/);
    await expect(
      this.page.getByRole('heading', { name: 'CRM Dashboard' }),
    ).toBeVisible();
  }

  async openDiscoveryCalls() {
    await this.sidebar.getByRole('link', { name: /Discovery Calls/i }).click();

    await expect(this.page).toHaveURL(/\/crm\/discovery/);
    await expect(
      this.page.getByRole('heading', { name: 'Discovery Calls' }),
    ).toBeVisible();
  }

  async openOpportunities() {
    await this.sidebar.getByRole('link', { name: /Opportunities/i }).click();

    await expect(this.page).toHaveURL(/\/crm#opportunities/);
    await expect(
      this.page.getByRole('heading', { name: 'Recent Opportunities' }),
    ).toBeVisible();
  }

  async openPipeline() {
    await this.sidebar.getByRole('link', { name: /Pipeline/i }).click();

    await expect(this.page).toHaveURL(/\/crm\/pipeline/);
    await expect(
      this.page.getByRole('heading', {
        name: 'Opportunity Pipeline',
        exact: true,
      }),
    ).toBeVisible();
  }
}
