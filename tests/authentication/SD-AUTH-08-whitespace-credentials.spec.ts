import { expect, test } from '../fixtures/test';

test('SD-AUTH-08 — Whitespace-only credentials', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login('   ', '   ');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  expect(await loginPage.errorText()).toMatch(/required|do not match/i);
});
