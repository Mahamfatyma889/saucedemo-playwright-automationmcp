// spec: specs/saucedemo-login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoAccounts } from '../data/accounts';

test.describe('Login and logout', () => {
  test('SD-LOGIN-01 — Valid login', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const account = demoAccounts.standardUser;

    // 1. Precondition: Start with a fresh, logged-out browser session at https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter the configured standard demo account credentials.
    await username.fill(account.username);
    await password.fill(account.password);
    await expect(username).toHaveValue(account.username);
    await expect(password).toHaveValue(account.password);

    // 3. Click Login.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });
});
