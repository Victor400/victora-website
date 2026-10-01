import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput() {
    return this.page.getByPlaceholder('Username');
  }

  get passwordInput() {
    return this.page.getByPlaceholder('Password');
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  get loginHeading() {
    return this.page.getByRole('heading', { name: 'CRM Login' });
  }

  get loginError() {
    return this.page.locator('p.text-red-600');
  }

  async goto() {
    await this.page.goto('/login');
    await expect(this.loginHeading).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginWithInvalidCredentials() {
    await this.login('invalid-user', 'invalid-password');
  }

  async expectLoginError() {
    await expect(this.loginError).toBeVisible();
  }
}
