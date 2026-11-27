// spec: specs/saucedemo-login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoAccounts } from '../data/accounts';

test.describe('Login and logout', () => {
  test('SD-LOGIN-06 — Locked-out user', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const errorAlert = page.getByRole('alert');
    const account = demoAccounts.lockedOutUser;

    // 1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    // 2. Enter the configured locked-out demo account credentials.
    await username.fill(account.username);
    await password.fill(account.password);
    await expect(username).toHaveValue(account.username);
    await expect(password).toHaveValue(account.password);

    // 3. Click Login.
    await loginButton.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(errorAlert).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });
});
