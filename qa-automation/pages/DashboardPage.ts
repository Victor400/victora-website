import { expect, Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', {
      name: 'CRM Dashboard',
      exact: true,
    });
  }

  get refreshButton() {
    return this.page.getByRole('button', {
      name: /Refresh Dashboard/i,
    });
  }

  get viewAllLeadsButton() {
    return this.page.getByRole('button', {
      name: /View All Leads/i,
    });
  }

  get quickActionsHeading() {
    return this.page.getByRole('heading', {
      name: 'Start a CRM action',
      exact: true,
    });
  }

  get quickActionsSection() {
    return this.quickActionsHeading.locator('xpath=ancestor::section[1]');
  }

  get viewDiscoveryCallsLink() {
    return this.quickActionsSection.locator('a[href="/crm/discovery"]');
  }

  get viewPipelineLink() {
    return this.quickActionsSection.locator('a[href="/crm/pipeline"]');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.refreshButton).toBeVisible();
  }

  async refresh() {
    await this.refreshButton.click();
    await expect(this.refreshButton).toBeVisible();
  }

  async expectQuickActions() {
    await expect(this.quickActionsHeading).toBeVisible();
  }

  async openDiscoveryCalls() {
    await expect(this.viewDiscoveryCallsLink).toBeVisible();
    await this.viewDiscoveryCallsLink.click();
    await expect(this.page).toHaveURL(/\/crm\/discovery\/?$/);
  }

  async openPipeline() {
    await expect(this.viewPipelineLink).toBeVisible();
    await this.viewPipelineLink.click();
    await expect(this.page).toHaveURL(/\/crm\/pipeline\/?$/);
  }
}
