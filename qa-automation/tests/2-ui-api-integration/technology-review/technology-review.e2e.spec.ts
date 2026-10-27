import { test, expect } from '../../../fixtures/fixtures';
import { TechnologyReviewPage } from '../../../pages/TechnologyReviewPage';
import {
  validTechnologyReviewFormData,
  createTechnologyReviewLeadData,
} from '../../../helpers/data/technologyReviewData';

const API_ENDPOINT = '**/api/leads/';

const validLeadResponse = {
  created: true,
  lead: {
    id: 501,
    name: validTechnologyReviewFormData.name,
    email: validTechnologyReviewFormData.email,
    company: validTechnologyReviewFormData.company,
  },
};

test.describe('Technology Review form', () => {
  test('form can be completed and submitted successfully', async ({ page }) => {
    const technologyReviewPage = new TechnologyReviewPage(page);
    const formData = validTechnologyReviewFormData;

    await page.route(API_ENDPOINT, async (route) => {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          ...validLeadResponse,
        }),
      });
    });

    await technologyReviewPage.goto();
    await technologyReviewPage.fillValidForm();

    await expect(technologyReviewPage.nameInput).toHaveValue(formData.name);
    await expect(technologyReviewPage.emailInput).toHaveValue(formData.email);
    await expect(technologyReviewPage.serviceSelect).toHaveValue(
      formData.service,
    );
    await expect(technologyReviewPage.systemTypeSelect).toHaveValue(
      formData.system_type,
    );
    await expect(technologyReviewPage.companySizeSelect).toHaveValue(
      formData.company_size,
    );
    await expect(technologyReviewPage.systemMaturitySelect).toHaveValue(
      formData.system_maturity,
    );
    await expect(technologyReviewPage.timelineSelect).toHaveValue(
      formData.timeline,
    );
    await expect(technologyReviewPage.budgetSelect).toHaveValue(
      formData.budget,
    );
    await expect(technologyReviewPage.challengeInput).toHaveValue(
      formData.challenge,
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
    const technologyReviewPage = new TechnologyReviewPage(page);

    await technologyReviewPage.goto();
    await technologyReviewPage.expectRequiredFields();
    await technologyReviewPage.submit();

    await expect(technologyReviewPage.nameInput).toBeFocused();
    await expect(technologyReviewPage.successMessage).not.toBeVisible();
  });

  test('invalid email input is rejected by browser validation', async ({
    page,
  }) => {
    const technologyReviewPage = new TechnologyReviewPage(page);
    let apiRequestMade = false;

    await page.route(API_ENDPOINT, async (route) => {
      apiRequestMade = true;

      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          ...validLeadResponse,
        }),
      });
    });

    await technologyReviewPage.goto();
    await technologyReviewPage.nameInput.fill(
      validTechnologyReviewFormData.name,
    );
    await technologyReviewPage.emailInput.fill('invalid-email');

    await expect(technologyReviewPage.emailInput).toHaveAttribute(
      'type',
      'email',
    );

    await technologyReviewPage.expectEmailFieldInvalid();
    await technologyReviewPage.submit();

    await expect(technologyReviewPage.emailInput).toBeFocused();
    await expect(technologyReviewPage.successMessage).not.toBeVisible();

    expect(apiRequestMade).toBe(false);
  });

  test('submit button displays loading state while request is processing', async ({
    page,
  }) => {
    const technologyReviewPage = new TechnologyReviewPage(page);
    let releaseRequest: (() => void) | undefined;

    const requestReleased = new Promise<void>((resolve) => {
      releaseRequest = resolve;
    });

    await page.route(API_ENDPOINT, async (route) => {
      await requestReleased;

      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          ...validLeadResponse,
        }),
      });
    });

    await technologyReviewPage.goto();
    await technologyReviewPage.fillValidForm();

    const submission = technologyReviewPage.submit();

    await expect(technologyReviewPage.submitButton).toHaveText('Submitting...');
    await expect(technologyReviewPage.submitButton).toBeDisabled();

    releaseRequest?.();

    await submission;
    await technologyReviewPage.expectSuccessfulSubmission();
  });

  test('API error message is displayed when submission fails', async ({
    page,
  }) => {
    const technologyReviewPage = new TechnologyReviewPage(page);
    const errorMessage = 'Unable to process your Technology Review request.';

    await page.route(API_ENDPOINT, async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          message: errorMessage,
        }),
      });
    });

    await technologyReviewPage.goto();
    await technologyReviewPage.fillValidForm();
    await technologyReviewPage.submit();

    await technologyReviewPage.expectErrorMessage(errorMessage);

    await expect(technologyReviewPage.successMessage).not.toBeVisible();
    await expect(technologyReviewPage.submitButton).toHaveText(
      'Request Review',
    );
    await expect(technologyReviewPage.submitButton).toBeEnabled();
  });

  test('UI submission creates a lead that can be independently verified through the API', async ({
    page,
    api,
  }) => {
    const leadData = createTechnologyReviewLeadData();
    const technologyReviewPage = new TechnologyReviewPage(page);

    await technologyReviewPage.goto();
    await technologyReviewPage.fillForm(leadData);

    const leadCreationResponsePromise = page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname.endsWith('/api/leads/') &&
        response.request().method() === 'POST',
    );

    await technologyReviewPage.submit();

    const leadCreationResponse = await leadCreationResponsePromise;

    expect(leadCreationResponse.status()).toBe(201);

    const creationBody = await leadCreationResponse.json();

    expect(creationBody).toHaveProperty('success', true);
    expect(creationBody).toHaveProperty('created', true);
    expect(creationBody.lead).toHaveProperty('id');

    const leadId = creationBody.lead.id;

    expect(creationBody.lead).toMatchObject({
      name: leadData.name,
      email: leadData.email,
      company: leadData.company,
    });

    await technologyReviewPage.expectSuccessfulSubmission();

    const leadDetailResponse = await api.getLeadDetail(leadId);

    expect(leadDetailResponse.status()).toBe(200);

    const leadDetailBody = await leadDetailResponse.json();

    expect(leadDetailBody).toHaveProperty('success', true);
    expect(leadDetailBody).toHaveProperty('lead');

    expect(leadDetailBody.lead).toMatchObject({
      id: leadId,
      name: leadData.name,
      email: leadData.email,
      company: leadData.company,
      website: leadData.website,
      service: leadData.service,
      system_type: leadData.system_type,
      company_size: leadData.company_size,
      system_maturity: leadData.system_maturity,
      timeline: leadData.timeline,
      budget: leadData.budget,
      challenge: leadData.challenge,
    });

    expect(leadDetailBody.lead.status).toBeTruthy();
    expect(leadDetailBody.lead.lead_score).toEqual(expect.any(Number));
  });
});
