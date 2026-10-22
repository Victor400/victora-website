
import { expect, type Locator, type Page } from '@playwright/test';

export interface TechnologyReviewFormData {
  name: string;
  email: string;
  company: string;
  website?: string;
  service: string;
  system_type: string;
  company_size: string;
  system_maturity: string;
  timeline: string;
  budget: string;
  challenge: string;
}

export class TechnologyReviewPage {
  readonly page: Page;
  readonly form: Locator;

  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly companyInput: Locator;
  readonly websiteInput: Locator;

  readonly serviceSelect: Locator;
  readonly systemTypeSelect: Locator;
  readonly companySizeSelect: Locator;
  readonly systemMaturitySelect: Locator;
  readonly timelineSelect: Locator;
  readonly budgetSelect: Locator;

  readonly challengeInput: Locator;
  readonly submitButton: Locator;

  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.form = page.locator('#contact form');

    this.nameInput = page.getByLabel('Name', { exact: true });
    this.emailInput = page.getByLabel('Email', { exact: true });
    this.companyInput = page.getByLabel('Company', { exact: true });
    this.websiteInput = page.getByLabel(
      'Company Website (Optional)',
      { exact: true },
    );

    this.serviceSelect = page.getByLabel(
      'Primary Area of Interest',
      { exact: true },
    );
    this.systemTypeSelect = page.getByLabel(
      'System Type',
      { exact: true },
    );
    this.companySizeSelect = page.getByLabel(
      'Company Size',
      { exact: true },
    );
    this.systemMaturitySelect = page.getByLabel(
      'System Maturity',
      { exact: true },
    );
    this.timelineSelect = page.getByLabel(
      'Project Timeline',
      { exact: true },
    );
    this.budgetSelect = page.getByLabel(
      'Estimated Budget',
      { exact: true },
    );

    this.challengeInput = page.getByLabel(
      'Tell us about your challenge',
      { exact: true },
    );

    // Use a stable selector because the button text changes during submission.
    this.submitButton = this.form.locator('button[type="submit"]');

    this.successMessage = page.getByText(
      'Your Technology Review request has been received.',
      { exact: true },
    );

    this.errorMessage = page.locator('#contact form .text-red-700');
  }

  async goto(): Promise<void> {
    await this.page.goto('/#contact');
    await expect(this.form).toBeVisible();
  }

  async fillValidForm(): Promise<void> {
    await this.fillForm({
      name: 'Sarah Thompson',
      email: 'sarah.thompson@example.com',
      company: 'Northstar Digital Ltd',
      website: 'https://northstar.example.com',
      service: 'qa',
      system_type: 'web_app',
      company_size: '11_50',
      system_maturity: 'growing',
      timeline: '1_3_months',
      budget: '5_10k',
      challenge:
        'We need to improve our regression coverage and release confidence across our customer-facing web application.',
    });
  }

  async fillForm(data: TechnologyReviewFormData): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website ?? '');

    await this.serviceSelect.selectOption(data.service);
    await this.systemTypeSelect.selectOption(data.system_type);
    await this.companySizeSelect.selectOption(data.company_size);
    await this.systemMaturitySelect.selectOption(data.system_maturity);
    await this.timelineSelect.selectOption(data.timeline);
    await this.budgetSelect.selectOption(data.budget);

    await this.challengeInput.fill(data.challenge);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async expectFormVisible(): Promise<void> {
    await expect(this.form).toBeVisible();
  }

  async expectRequiredFields(): Promise<void> {
    const requiredFields = [
      this.nameInput,
      this.emailInput,
      this.serviceSelect,
      this.systemTypeSelect,
      this.companySizeSelect,
      this.systemMaturitySelect,
      this.timelineSelect,
      this.budgetSelect,
      this.challengeInput,
    ];

    for (const field of requiredFields) {
      await expect(field).toHaveAttribute('required', '');
    }
  }

  async expectEmailFieldInvalid(): Promise<void> {
    await expect(this.emailInput).toHaveJSProperty(
      'validity.valid',
      false,
    );
  }

  async expectSuccessfulSubmission(): Promise<void> {
    await expect(this.successMessage).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Technology Review Submitted',
        exact: true,
      }),
    ).toBeVisible();
  }

  async expectErrorMessage(message: string): Promise<void> {
    await expect(this.errorMessage).toHaveText(message);
  }
}
