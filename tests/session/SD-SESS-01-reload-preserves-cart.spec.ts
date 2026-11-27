import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-SESS-01 — Reload preserves authenticated cart', async ({
  loginPage,
  inventoryPage,
  appHeader,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.reload();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  expect(await appHeader.cartCount()).toBe(1);
  await inventoryPage.removeFromCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(0);
});
