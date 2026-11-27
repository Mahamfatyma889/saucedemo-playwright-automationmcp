import { type Locator, type Page } from '@playwright/test';

const SAUCEDEMO_BASE_URL = 'https://www.saucedemo.com';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorAlert: Locator;
  private readonly dismissErrorButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorAlert = page.getByRole('alert');
    this.dismissErrorButton = page.getByRole('button', { name: 'Dismiss error' });
  }

  async goto(): Promise<void> {
    await this.page.goto(SAUCEDEMO_BASE_URL);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async usernameValue(): Promise<string> {
    return this.usernameInput.inputValue();
  }

  async passwordValue(): Promise<string> {
    return this.passwordInput.inputValue();
  }

  async errorText(): Promise<string | null> {
    if ((await this.errorAlert.count()) === 0) {
      return null;
    }

    return this.errorAlert.innerText();
  }

  async isErrorVisible(): Promise<boolean> {
    return this.errorAlert.isVisible();
  }

  async dismissError(): Promise<void> {
    await this.dismissErrorButton.click();
  }

  async gotoProtectedRoute(path: `/${string}`): Promise<void> {
    if (path.startsWith('//')) {
      throw new Error('Protected routes must be same-origin paths.');
    }

    await this.page.goto(`${SAUCEDEMO_BASE_URL}${path}`);
  }
}
