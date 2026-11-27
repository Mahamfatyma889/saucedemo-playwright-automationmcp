// spec: specs/saucedemo-login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoAccounts, invalidUsername } from '../data/accounts';

test.describe('Login and logout', () => {
  test('SD-LOGIN-02 — Invalid username', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const errorAlert = page.getByRole('alert');
    const account = demoAccounts.standardUser;

    // 1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    // 2. Enter an invalid username and the configured demo password.
    await username.fill(invalidUsername);
    await password.fill(account.password);
    await expect(username).toHaveValue(invalidUsername);
    await expect(password).toHaveValue(account.password);

    // 3. Click Login.
    await loginButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(errorAlert).toHaveText('Epic sadface: Username and password do not match any user in this service');
  });
});
