import { test, expect } from '@playwright/test';
import { TechnologyReviewPage } from '../../pages/TechnologyReviewPage';

const API_ENDPOINT = '**/api/leads/';

const validLeadResponse = {
  created: true,
  lead: {
    id: 501,
    name: 'Sarah Thompson',
    email: 'sarah.thompson@example.com',
    company: 'Northstar Digital Ltd',
  },
};

test.describe('Technology Review form', () => {
  test('form can be completed and submitted successfully', async ({
    page,
  }) => {
    const technologyReviewPage =
      new TechnologyReviewPage(page);

    await page.route(
      API_ENDPOINT,
      async (route) => {
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify(validLeadResponse),
        });
      },
    );

    await technologyReviewPage.goto();

    await technologyReviewPage.fillValidForm();

    await expect(
      technologyReviewPage.nameInput,
    ).toHaveValue('Sarah Thompson');

    await expect(
      technologyReviewPage.emailInput,
    ).toHaveValue(
      'sarah.thompson@example.com',
    );

    await expect(
      technologyReviewPage.serviceSelect,
    ).toHaveValue('qa');

    await expect(
      technologyReviewPage.systemTypeSelect,
    ).toHaveValue('web_app');

    await expect(
      technologyReviewPage.companySizeSelect,
    ).toHaveValue('11_50');

    await expect(
      technologyReviewPage.systemMaturitySelect,
    ).toHaveValue('growing');

    await expect(
      technologyReviewPage.timelineSelect,
    ).toHaveValue('1_3_months',
    );

    await expect(
      technologyReviewPage.budgetSelect,
    ).toHaveValue('5_10k');

    await expect(
      technologyReviewPage.challengeInput,
    ).toHaveValue(
      'We need to improve our regression coverage and release confidence across our customer-facing web application.',
    );

    await technologyReviewPage.submit();

    await technologyReviewPage.expectSuccessfulSubmission();

    await expect(
      page.getByRole('link', {
        name: 'Book Discovery Call →',
      }),
    ).toBeVisible();
  });

  test('required-field validation prevents incomplete submission', async ({
    page,
  }) => {
    const technologyReviewPage =
      new TechnologyReviewPage(page);

    await technologyReviewPage.goto();

    await technologyReviewPage.expectRequiredFields();

    await technologyReviewPage.submit();

    await expect(
      technologyReviewPage.nameInput,
    ).toBeFocused();

    await expect(
      technologyReviewPage.successMessage,
    ).not.toBeVisible();
  });

  test('invalid email input is rejected by browser validation', async ({
    page,
  }) => {
    const technologyReviewPage =
      new TechnologyReviewPage(page);

    let apiRequestMade = false;

    await page.route(
      API_ENDPOINT,
      async (route) => {
        apiRequestMade = true;

        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify(validLeadResponse),
        });
      },
    );

    await technologyReviewPage.goto();

    await technologyReviewPage.nameInput.fill(
      'Sarah Thompson',
    );

    await technologyReviewPage.emailInput.fill(
      'invalid-email',
    );

    await expect(
      technologyReviewPage.emailInput,
    ).toHaveAttribute('type', 'email');

    await technologyReviewPage.expectEmailFieldInvalid();

    await technologyReviewPage.submit();

    await expect(
      technologyReviewPage.emailInput,
    ).toBeFocused();

    await expect(
      technologyReviewPage.successMessage,
    ).not.toBeVisible();

    expect(apiRequestMade).toBe(false);
  });

  test('submit button displays loading state while request is processing', async ({
    page,
  }) => {
    const technologyReviewPage =
      new TechnologyReviewPage(page);

    let releaseRequest:
      | (() => void)
      | undefined;

    const requestReleased =
      new Promise<void>((resolve) => {
        releaseRequest = resolve;
      });

    await page.route(
      API_ENDPOINT,
      async (route) => {
        await requestReleased;

        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify(
            validLeadResponse,
          ),
        });
      },
    );

    await technologyReviewPage.goto();

    await technologyReviewPage.fillValidForm();

    const submission =
      technologyReviewPage.submit();

    await expect(
      technologyReviewPage.submitButton,
    ).toHaveText('Submitting...');

    await expect(
      technologyReviewPage.submitButton,
    ).toBeDisabled();

    releaseRequest?.();

    await submission;

    await technologyReviewPage.expectSuccessfulSubmission();
  });

  test('API error message is displayed when submission fails', async ({
    page,
  }) => {
    const technologyReviewPage =
      new TechnologyReviewPage(page);

    const errorMessage =
      'Unable to process your Technology Review request.';

    await page.route(
      API_ENDPOINT,
      async (route) => {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({
            message: errorMessage,
          }),
        });
      },
    );

    await technologyReviewPage.goto();

    await technologyReviewPage.fillValidForm();

    await technologyReviewPage.submit();

    await technologyReviewPage.expectErrorMessage(
      errorMessage,
    );

    await expect(
      technologyReviewPage.successMessage,
    ).not.toBeVisible();

    await expect(
      technologyReviewPage.submitButton,
    ).toHaveText('Request Review');

    await expect(
      technologyReviewPage.submitButton,
    ).toBeEnabled();
  });
});