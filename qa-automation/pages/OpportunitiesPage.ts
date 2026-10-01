import { expect, Page } from '@playwright/test';

export class OpportunitiesPage {
  constructor(private readonly page: Page) {}

  get section() {
    return this.page.locator('#opportunities');
  }

  get heading() {
    return this.section.getByRole('heading', {
      name: 'Recent Opportunities',
    });
  }

  get opportunityLinks() {
    return this.section.locator('a[href*="/crm/leads/"]');
  }

  async goto() {
    await this.page.goto('/crm#opportunities');

    await expect(this.heading).toBeVisible({
      timeout: 10000,
    });
  }

  async expectLoaded() {
    await expect(this.section).toBeVisible();
    await expect(this.heading).toBeVisible();
  }

  async getOpportunityCount() {
    return this.opportunityLinks.count();
  }

  async openFirstOpportunity() {
    const opportunity = this.opportunityLinks.first();

    await expect(opportunity).toBeVisible({
      timeout: 10000,
    });

    await opportunity.click();
  }
}
