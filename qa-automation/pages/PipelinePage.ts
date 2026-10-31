import { expect, Page } from '@playwright/test';

export class PipelinePage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', {
      name: 'Opportunity Pipeline',
      exact: true,
    });
  }

  get refreshButton() {
    return this.page.getByRole('button', {
      name: /Refresh pipeline/i,
    });
  }

  get stageSelects() {
    return this.page.locator('select[aria-label^="Change stage for"]');
  }

  get pipelineColumns() {
    return this.page.locator('section');
  }

  async goto() {
    await this.page.goto('/crm/pipeline');

    await expect(this.heading).toBeVisible({
      timeout: 10000,
    });
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.refreshButton).toBeVisible();
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async getOpportunityCount() {
    return this.stageSelects.count();
  }

  async getFirstOpportunityStage() {
    const select = this.stageSelects.first();

    await expect(select).toBeVisible({
      timeout: 10000,
    });

    return select.inputValue();
  }

  async getFirstOpportunityStageOptions() {
    const select = this.stageSelects.first();

    await expect(select).toBeVisible({
      timeout: 10000,
    });

    return select.locator('option').evaluateAll((options) =>
      options.map((option) => ({
        value: (option as HTMLOptionElement).value,
        label: option.textContent?.trim() || '',
      })),
    );
  }

  async changeFirstOpportunityStage(stage: string) {
    const select = this.stageSelects.first();

    await expect(select).toBeVisible({
      timeout: 10000,
    });

    await select.selectOption(stage);
  }
}
