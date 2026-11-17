import { expect, Page } from '@playwright/test';

import type { DiscoveryCallStatus } from '../api/types';

export class DiscoveryCallsPage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', {
      name: 'Discovery Calls',
      exact: true,
    });
  }

  get refreshButton() {
    return this.page.getByRole('button', { name: /^Refresh$/i });
  }

  get scheduleButton() {
    return this.page.locator('a[href="/crm/book-discovery-call"]').first();
  }

  get discoveryCallCards() {
    return this.page.locator('article');
  }

  get statusSelects() {
    return this.page.locator('select[aria-label^="Update status for"]');
  }

  async goto() {
    await this.page.goto('/crm/discovery');
    await expect(this.heading).toBeVisible({ timeout: 10000 });
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.refreshButton).toBeVisible();
    await expect(this.scheduleButton).toBeVisible();
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async getCallCount() {
    return this.discoveryCallCards.count();
  }

  async expectDiscoveryCallData() {
    const count = await this.getCallCount();

    if (count === 0) {
      return;
    }

    await expect(this.discoveryCallCards.first()).toBeVisible();
  }

  async getFirstStatusSelect() {
    const select = this.statusSelects.first();
    await expect(select).toBeVisible({ timeout: 10000 });
    return select;
  }

  async getFirstCallStatus() {
    const select = await this.getFirstStatusSelect();
    return select.inputValue();
  }

  async updateFirstCallStatus(status: DiscoveryCallStatus) {
    const select = await this.getFirstStatusSelect();
    await select.selectOption(status);
  }
}
