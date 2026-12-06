import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { TechnologyReviewWorld } from '../support/world';
import { TechnologyReviewPage } from '../pages/TechnologyReviewPage';

import {
  createBddTechnologyReviewData,
  alternativeBddDropdownValues,
} from '../helpers/data/technologyReviewBddData';

// --------------------------------------------------
// Shared helpers
// --------------------------------------------------

/**
 * Submits the form through the browser and captures
 * the real POST response from the backend.
 *
 * This is a genuine E2E submission. The API is not mocked.
 */
async function submitAndCaptureLead(
  world: TechnologyReviewWorld,
): Promise<void> {
  if (!world.page || !world.technologyReviewPage) {
    throw new Error('Technology Review page has not been initialised.');
  }

  const responsePromise = world.page.waitForResponse((response) => {
    return (
      response.request().method() === 'POST' &&
      new URL(response.url()).pathname.endsWith('/api/leads/')
    );
  });

  await world.technologyReviewPage.submit();

  const response = await responsePromise;

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  world.creationResponseBody = responseBody;

  expect(responseBody.success).toBe(true);
  expect(responseBody.created).toBe(true);
  expect(responseBody.lead).toBeDefined();

  expect(responseBody.lead).toHaveProperty('id');
  expect(responseBody.lead).toHaveProperty('name');
  expect(responseBody.lead).toHaveProperty('email');
  expect(responseBody.lead).toHaveProperty('company');

  world.createdLeadId = responseBody.lead.id;

  expect(world.createdLeadId).toEqual(expect.any(Number));

  expect(responseBody.lead).toMatchObject({
    name: world.formData?.name,
    email: world.formData?.email,
    company: world.formData?.company,
  });
}

/**
 * Retrieves the created lead independently through the API.
 */
async function retrieveCreatedLead(
  world: TechnologyReviewWorld,
): Promise<Record<string, any>> {
  if (!world.api || !world.createdLeadId) {
    throw new Error('API client or created lead ID is missing.');
  }

  const response = await world.api.getLeadDetail(world.createdLeadId);

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.success).toBe(true);
  expect(responseBody.lead).toBeDefined();

  const lead = responseBody.lead;

  expect(lead.id).toBe(world.createdLeadId);

  world.leadDetailBody = lead;

  return lead;
}

// --------------------------------------------------
// Given
// --------------------------------------------------

Given(
  'I am on the Technology Review form',
  { timeout: 30000 },
  async function (this: TechnologyReviewWorld) {
    if (!this.page) {
      throw new Error('Browser page has not been created.');
    }

    this.technologyReviewPage = new TechnologyReviewPage(this.page);

    await this.technologyReviewPage.goto();
    await this.technologyReviewPage.expectFormVisible();
  },
);

// --------------------------------------------------
// When
// --------------------------------------------------

When(
  'I complete the form with valid customer details',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    this.formData = createBddTechnologyReviewData();

    await this.technologyReviewPage.fillForm(this.formData);
  },
);

When(
  'I submit the Technology Review request',
  { timeout: 30000 },
  async function (this: TechnologyReviewWorld) {
    await submitAndCaptureLead(this);
  },
);

When(
  'I attempt to submit the Technology Review request',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.submit();
  },
);

When(
  'I submit the form without entering any details',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.submit();
  },
);

When(
  'I complete the form with an invalid email address',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    this.formData = createBddTechnologyReviewData({
      email: 'invalid-email',
    });

    await this.technologyReviewPage.fillForm(this.formData);
  },
);

When(
  'I replace the email address with {string}',
  async function (this: TechnologyReviewWorld, email: string) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.replaceEmailAddress(email);

    if (this.formData) {
      this.formData.email = email;
    }
  },
);

When(
  'I replace the website address with {string}',
  async function (this: TechnologyReviewWorld, website: string) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.replaceWebsiteAddress(website);

    if (this.formData) {
      this.formData.website = website;
    }
  },
);

When(
  'I complete the form with valid customer details but no website',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    this.formData = createBddTechnologyReviewData({
      website: '',
    });

    await this.technologyReviewPage.fillForm(this.formData);
  },
);

When(
  'I complete the form with valid customer details but no company name',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    this.formData = createBddTechnologyReviewData({
      company: '',
    });

    await this.technologyReviewPage.fillForm(this.formData);
  },
);

When(
  'I complete the form using alternative valid dropdown selections',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    this.formData = createBddTechnologyReviewData(alternativeBddDropdownValues);

    await this.technologyReviewPage.fillForm(this.formData);
  },
);

When(
  'I clear the {string} field',
  async function (this: TechnologyReviewWorld, fieldName: string) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.clearField(fieldName);
  },
);

// --------------------------------------------------
// Then
// --------------------------------------------------

Then(
  'I should see the successful submission confirmation',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.expectSuccessfulSubmission();
  },
);

Then(
  'the created lead should be saved in the backend',
  async function (this: TechnologyReviewWorld) {
    const lead = await retrieveCreatedLead(this);

    expect(lead.id).toBe(this.createdLeadId);
  },
);

Then(
  'I should be able to retrieve the created lead through the API',
  async function (this: TechnologyReviewWorld) {
    const lead = this.leadDetailBody ?? (await retrieveCreatedLead(this));

    expect(lead.id).toBe(this.createdLeadId);
    expect(lead.name).toBe(this.formData?.name);
    expect(lead.email).toBe(this.formData?.email);
    expect(lead.company).toBe(this.formData?.company);
  },
);

Then(
  'the {string} field should be rejected as required',
  async function (this: TechnologyReviewWorld, fieldName: string) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.expectFieldRequiredAndInvalid(fieldName);
  },
);

Then(
  'the form should remain visible',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.expectFormVisible();
  },
);

Then(
  'the browser should reject the email address',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    const emailIsValid = await this.technologyReviewPage.emailInput.evaluate(
      (element) => (element as HTMLInputElement).validity.valid,
    );

    expect(emailIsValid).toBe(false);
  },
);

Then(
  'the browser should reject the website address',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.expectWebsiteAddressInvalid();
  },
);

Then(
  'the company field should be optional',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await this.technologyReviewPage.expectCompanyOptional();
  },
);

Then(
  'the form should not be submitted',
  async function (this: TechnologyReviewWorld) {
    if (!this.technologyReviewPage) {
      throw new Error('Technology Review page is not initialised.');
    }

    await expect(this.technologyReviewPage.successMessage).not.toBeVisible();

    await this.technologyReviewPage.expectFormVisible();

    expect(this.createdLeadId).toBeUndefined();
  },
);

Then(
  'the created lead should be saved without a website value',
  async function (this: TechnologyReviewWorld) {
    const lead = await retrieveCreatedLead(this);

    expect(lead.id).toBe(this.createdLeadId);
    expect(lead.website ?? '').toBe('');
  },
);

Then(
  'the created lead should be saved without a company name',
  async function (this: TechnologyReviewWorld) {
    const lead = await retrieveCreatedLead(this);

    expect(lead.id).toBe(this.createdLeadId);
    expect(lead.company ?? '').toBe('');
  },
);

Then(
  'the created lead should contain the selected dropdown values',
  async function (this: TechnologyReviewWorld) {
    const lead = await retrieveCreatedLead(this);

    expect(lead.service).toBe(this.formData?.service);
    expect(lead.system_type).toBe(this.formData?.system_type);
    expect(lead.company_size).toBe(this.formData?.company_size);
    expect(lead.system_maturity).toBe(this.formData?.system_maturity);
    expect(lead.timeline).toBe(this.formData?.timeline);
    expect(lead.budget).toBe(this.formData?.budget);
  },
);

Then(
  'the backend should return a valid lead identifier',
  async function (this: TechnologyReviewWorld) {
    expect(this.createdLeadId).toEqual(expect.any(Number));
  },
);

Then(
  'the created lead should contain the expected customer information',
  async function (this: TechnologyReviewWorld) {
    const lead = await retrieveCreatedLead(this);

    expect(lead.name).toBe(this.formData?.name);
    expect(lead.email).toBe(this.formData?.email);
    expect(lead.company).toBe(this.formData?.company);
    expect(lead.website).toBe(this.formData?.website);
    expect(lead.service).toBe(this.formData?.service);
    expect(lead.system_type).toBe(this.formData?.system_type);
    expect(lead.company_size).toBe(this.formData?.company_size);
    expect(lead.system_maturity).toBe(this.formData?.system_maturity);
    expect(lead.timeline).toBe(this.formData?.timeline);
    expect(lead.budget).toBe(this.formData?.budget);
    expect(lead.challenge).toBe(this.formData?.challenge);
  },
);

Then(
  'the lead should contain valid status and lead score values',
  async function (this: TechnologyReviewWorld) {
    const lead = this.leadDetailBody ?? (await retrieveCreatedLead(this));

    expect(lead.status).toBeTruthy();
    expect(lead.lead_score).toEqual(expect.any(Number));
  },
);
