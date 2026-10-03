import { test, expect } from '@playwright/test';

test.describe('Homepage smoke tests', () => {
  test('homepage loads successfully', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(
      /Victora Technology \| Software Engineering, QA & DevOps Consultancy/,
    );

    await expect(page.locator('body')).toContainText('Victora Technology');
  });

  test('core homepage sections are visible', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#services')).toBeVisible();
    await expect(page.locator('#work')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
    await expect(page.locator('#contact form')).toBeVisible();
  });

  test('primary navigation links navigate to the correct sections', async ({
    page,
  }) => {
    await page.goto('/');

    const navigation = page.getByRole('navigation', {
      name: 'Main navigation',
    });

    const servicesLink = navigation.getByRole('link', {
      name: 'Services',
      exact: true,
    });

    const caseStudiesLink = navigation.getByRole('link', {
      name: 'Case Studies',
      exact: true,
    });

    const aboutLink = navigation.getByRole('link', {
      name: 'About',
      exact: true,
    });

    const contactLink = navigation.getByRole('link', {
      name: 'Contact',
      exact: true,
    });

    await expect(servicesLink).toBeVisible();
    await servicesLink.click();
    await expect(page).toHaveURL(/\/#services$/);
    await expect(page.locator('#services')).toBeVisible();

    await caseStudiesLink.click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator('#work')).toBeVisible();

    await aboutLink.click();
    await expect(page).toHaveURL(/\/#about$/);
    await expect(page.locator('#about')).toBeVisible();

    await contactLink.click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator('#contact')).toBeVisible();
  });

  test('legal pages are accessible', async ({ page }) => {
    await page.goto('/privacy-policy');

    await expect(page).toHaveURL(/\/privacy-policy$/);
    await expect(page.locator('body')).toContainText('Privacy Policy');

    await page.goto('/terms-of-use');

    await expect(page).toHaveURL(/\/terms-of-use$/);
    await expect(page.locator('body')).toContainText('Terms of Use');

    await page.goto('/cookie-policy', {
      waitUntil: 'domcontentloaded',
    });

    await expect(page).toHaveURL(/\/cookie-policy$/);
    await expect(page.locator('body')).toContainText('Cookie Policy');
  });
});
