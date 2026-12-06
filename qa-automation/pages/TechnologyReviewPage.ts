import { expect, type Locator, type Page } from '@playwright/test';
import { validTechnologyReviewFormData } from '../helpers/data/technologyReviewData';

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
    this.websiteInput = page.getByLabel('Company Website (Optional)', {
      exact: true,
    });

    this.serviceSelect = page.getByLabel('Primary Area of Interest', {
      exact: true,
    });
    this.systemTypeSelect = page.getByLabel('System Type', { exact: true });
    this.companySizeSelect = page.getByLabel('Company Size', { exact: true });
    this.systemMaturitySelect = page.getByLabel('System Maturity', {
      exact: true,
    });
    this.timelineSelect = page.getByLabel('Project Timeline', { exact: true });
    this.budgetSelect = page.getByLabel('Estimated Budget', { exact: true });

    this.challengeInput = page.getByLabel('Tell us about your challenge', {
      exact: true,
    });

    // Stable selector: button text can change during submission.
    this.submitButton = this.form.locator('button[type="submit"]');

    this.successMessage = page.getByText(
      'Your Technology Review request has been received.',
      { exact: true },
    );

    this.errorMessage = page.locator('#contact form .text-red-700');
  }

  // --------------------------------------------------
  // Navigation
  // --------------------------------------------------

  async goto(): Promise<void> {
    await this.page.goto('/#contact', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
  }

  // --------------------------------------------------
  // Form completion
  // --------------------------------------------------

  async fillValidForm(): Promise<void> {
    await this.fillForm(validTechnologyReviewFormData);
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

  async replaceEmailAddress(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async replaceWebsiteAddress(website: string): Promise<void> {
    await this.websiteInput.fill(website);
  }

  async clearCompanyName(): Promise<void> {
    await this.companyInput.fill('');
  }

  // --------------------------------------------------
  // Form submission
  // --------------------------------------------------

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  // --------------------------------------------------
  // Form visibility and validation
  // --------------------------------------------------

  async expectFormVisible(): Promise<void> {
    await expect(this.form).toBeVisible({
      timeout: 15000,
    });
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
    await expect(this.emailInput).toHaveJSProperty('validity.valid', false);
  }

  async expectWebsiteAddressInvalid(): Promise<void> {
    const isValid = await this.websiteInput.evaluate(
      (element) => (element as HTMLInputElement).validity.valid,
    );

    expect(isValid).toBe(false);
  }

  async expectCompanyOptional(): Promise<void> {
    await expect(this.companyInput).not.toHaveAttribute('required', '');
  }

  async clearField(fieldName: string): Promise<void> {
    const fields: Record<string, Locator> = {
      name: this.nameInput,
      email: this.emailInput,
      service: this.serviceSelect,
      system_type: this.systemTypeSelect,
      company_size: this.companySizeSelect,
      system_maturity: this.systemMaturitySelect,
      timeline: this.timelineSelect,
      budget: this.budgetSelect,
      challenge: this.challengeInput,
    };

    const field = fields[fieldName];

    if (!field) {
      throw new Error(`Unknown Technology Review field: ${fieldName}`);
    }

    const selectFields = [
      'service',
      'system_type',
      'company_size',
      'system_maturity',
      'timeline',
      'budget',
    ];

    if (selectFields.includes(fieldName)) {
      await field.selectOption('');
      return;
    }

    await field.fill('');
  }

  async expectFieldRequiredAndInvalid(fieldName: string): Promise<void> {
    const fields: Record<string, Locator> = {
      name: this.nameInput,
      email: this.emailInput,
      service: this.serviceSelect,
      system_type: this.systemTypeSelect,
      company_size: this.companySizeSelect,
      system_maturity: this.systemMaturitySelect,
      timeline: this.timelineSelect,
      budget: this.budgetSelect,
      challenge: this.challengeInput,
    };

    const field = fields[fieldName];

    if (!field) {
      throw new Error(`Unknown Technology Review field: ${fieldName}`);
    }

    await expect(field).toHaveAttribute('required', '');

    const validity = await field.evaluate((element) => ({
      valueMissing: (element as HTMLInputElement).validity.valueMissing,
      valid: (element as HTMLInputElement).validity.valid,
    }));

    expect(validity.valueMissing).toBe(true);
    expect(validity.valid).toBe(false);
  }

  // --------------------------------------------------
  // Submission outcomes
  // --------------------------------------------------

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
