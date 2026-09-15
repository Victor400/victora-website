import { expect, type Locator, type Page } from '@playwright/test';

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

    this.nameInput = page.getByLabel('Name', {
      exact: true,
    });

    this.emailInput = page.getByLabel('Email', {
      exact: true,
    });

    this.companyInput = page.getByLabel('Company', {
      exact: true,
    });

    this.websiteInput = page.getByLabel(
      'Company Website (Optional)',
      {
        exact: true,
      },
    );

    this.serviceSelect = page.getByLabel(
      'Primary Area of Interest',
      {
        exact: true,
      },
    );

    this.systemTypeSelect = page.getByLabel(
      'System Type',
      {
        exact: true,
      },
    );

    this.companySizeSelect = page.getByLabel(
      'Company Size',
      {
        exact: true,
      },
    );

    this.systemMaturitySelect = page.getByLabel(
      'System Maturity',
      {
        exact: true,
      },
    );

    this.timelineSelect = page.getByLabel(
      'Project Timeline',
      {
        exact: true,
      },
    );

    this.budgetSelect = page.getByLabel(
      'Estimated Budget',
      {
        exact: true,
      },
    );

    this.challengeInput = page.getByLabel(
      'Tell us about your challenge',
      {
        exact: true,
      },
    );

    // The button text changes from "Request Review"
    // to "Submitting..." during submission.
    // Use the stable submit type instead of the changing text.
    this.submitButton = this.form.locator(
      'button[type="submit"]',
    );

    this.successMessage = page.getByText(
      'Your Technology Review request has been received.',
      {
        exact: true,
      },
    );

    this.errorMessage = page.locator(
      '#contact form .text-red-700',
    );
  }

  async goto(): Promise<void> {
    await this.page.goto('/#contact');

    await expect(this.form).toBeVisible();
  }

  async fillValidForm(): Promise<void> {
    await this.nameInput.fill('Sarah Thompson');

    await this.emailInput.fill(
      'sarah.thompson@example.com',
    );

    await this.companyInput.fill(
      'Northstar Digital Ltd',
    );

    await this.websiteInput.fill(
      'https://northstar.example.com',
    );

    await this.serviceSelect.selectOption('qa');

    await this.systemTypeSelect.selectOption('web_app');

    await this.companySizeSelect.selectOption('11_50');

    await this.systemMaturitySelect.selectOption(
      'growing',
    );

    await this.timelineSelect.selectOption(
      '1_3_months',
    );

    await this.budgetSelect.selectOption(
      '5_10k',
    );

    await this.challengeInput.fill(
      'We need to improve our regression coverage and release confidence across our customer-facing web application.',
    );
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
      await expect(field).toHaveAttribute(
        'required',
        '',
      );
    }
  }

  async expectEmailFieldInvalid(): Promise<void> {
    await expect(
      this.emailInput,
    ).toHaveJSProperty('validity.valid', false);
  }

  async expectSuccessfulSubmission(): Promise<void> {
    await expect(
      this.successMessage,
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Technology Review Submitted',
        exact: true,
      }),
    ).toBeVisible();
  }

  async expectErrorMessage(
    message: string,
  ): Promise<void> {
    await expect(
      this.errorMessage,
    ).toHaveText(message);
  }
}