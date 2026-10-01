import { expect, Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', {
      name: 'CRM Dashboard',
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
      name: /Start a CRM action/i,
    });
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
    await this.page
      .getByRole('link', {
        name: 'View Discovery Calls',
      })
      .click();
  }

  async openPipeline() {
    await this.page
      .getByRole('link', {
        name: 'View Pipeline',
      })
      .click();
  }
}
