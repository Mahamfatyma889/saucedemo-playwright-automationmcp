// spec: specs/saucedemo-login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { demoAccounts } from '../data/accounts';

test.describe('Login and logout', () => {
  test('SD-LOGIN-07 — Logout', async ({ page }) => {
    const username = page.locator('[data-test="username"]');
    const password = page.locator('[data-test="password"]');
    const loginButton = page.locator('[data-test="login-button"]');
    const productsHeading = page.getByText('Products', { exact: true });
    const account = demoAccounts.standardUser;

    // 1. Precondition: Start with a fresh browser session at https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();

    // 2. Enter the configured standard demo account credentials, then click Login.
    await username.fill(account.username);
    await password.fill(account.password);
    await expect(username).toHaveValue(account.username);
    await expect(password).toHaveValue(account.password);
    await loginButton.click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(productsHeading).toBeVisible();

    // 3. Click Open Menu, then click Logout in the navigation menu.
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(username).toHaveValue('');
    await expect(password).toHaveValue('');
    await expect(productsHeading).toHaveCount(0);
  });
});
