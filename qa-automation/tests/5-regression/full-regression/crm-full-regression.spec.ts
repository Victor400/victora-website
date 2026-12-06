import { test, expect } from '../../../fixtures/fixtures';
import { createApiClient } from '../../../api/apiClient';
import { uniqueTestId, validLeadPayload } from '../../../api/testData';

test.describe('CRM Full Regression', () => {
  test('new lead can be created, reviewed, qualified and verified after reload', async ({
    page,
    api,
  }) => {
    // STEP 1: Create an isolated lead for this test run.
    const uniqueSuffix = uniqueTestId('full-regression');

    const payload = {
      ...validLeadPayload(),
      name: `Full Regression Lead ${uniqueSuffix}`,
      company: `Victora Regression ${uniqueSuffix}`,
      challenge: 'End-to-end CRM regression validation',
    };

    const createResponse = await api.createLead(payload);

    expect(createResponse.status()).toBe(201);

    const createBody = await createResponse.json();
    expect(createBody).toHaveProperty('success', true);
    expect(createBody).toHaveProperty('created', true);
    expect(createBody.lead?.id).toBeTruthy();

    const leadId = String(createBody.lead.id);

    // STEP 2: Open the exact lead in the authenticated CRM.
    await page.goto(`/crm/leads/${leadId}`);

    await expect(page).toHaveURL(new RegExp(`/crm/leads/${leadId}/?$`));

    await expect(
      page.getByRole('heading', {
        name: payload.name,
        exact: true,
      }),
    ).toBeVisible();

    // STEP 3: Verify contact information.
    const contactHeading = page.getByRole('heading', {
      name: 'Contact Information',
    });

    await expect(contactHeading).toBeVisible();

    const contactInformation = contactHeading.locator('..');

    await expect(contactInformation).toContainText(payload.name);
    await expect(contactInformation).toContainText(payload.email);
    await expect(contactInformation).toContainText(payload.company);

    // STEP 4: Verify qualification information.
    const qualificationHeading = page.getByRole('heading', {
      name: 'Qualification Answers',
    });

    await expect(qualificationHeading).toBeVisible();

    const qualificationAnswers = qualificationHeading.locator('..');

    await expect(qualificationAnswers).toContainText('Service');
    await expect(qualificationAnswers).toContainText('System Type');
    await expect(qualificationAnswers).toContainText('Budget');
    await expect(qualificationAnswers).toContainText(
      'End-to-end CRM regression validation',
    );

    // STEP 5: Update this lead through the CRM interface.
    await page
      .getByRole('button', {
        name: 'Activity',
        exact: true,
      })
      .click();

    await expect(
      page.getByRole('heading', {
        name: 'Status Workflow',
        exact: true,
      }),
    ).toBeVisible();

    const statusSelect = page.locator('select').last();

    await expect(statusSelect).toBeVisible();
    await statusSelect.selectOption('qualified');

    await page
      .getByRole('button', {
        name: 'Update Status',
        exact: true,
      })
      .click();

    await expect(
      page.getByText('Status updated successfully.', {
        exact: true,
      }),
    ).toBeVisible();

    // STEP 6: Reload and verify that the update persists.
    await page.reload();

    await expect(
      page.getByRole('heading', {
        name: payload.name,
        exact: true,
      }),
    ).toBeVisible();

    await page
      .getByRole('button', {
        name: 'Activity',
        exact: true,
      })
      .click();

    await expect(
      page.getByText('Qualified', { exact: true }).first(),
    ).toBeVisible();

    // STEP 7: Independently verify the lead through the authenticated API.
    // page.request shares the browser context's authentication state.
    const authenticatedApi = createApiClient(page.request);
    const detailResponse = await authenticatedApi.getLeadDetail(leadId);

    expect(
      detailResponse.status(),
      'The CRM lead-detail API should return the created lead',
    ).toBe(200);

    const detailBody = await detailResponse.json();
    const lead = detailBody.lead ?? detailBody;

    expect(lead).toMatchObject({
      name: payload.name,
      email: payload.email,
      company: payload.company,
      status: 'qualified',
    });
  });
});
