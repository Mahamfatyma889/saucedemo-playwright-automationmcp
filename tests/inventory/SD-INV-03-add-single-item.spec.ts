import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-INV-03 — Add one item from inventory', async ({
  loginPage,
  inventoryPage,
  appHeader,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  expect(await appHeader.cartCount()).toBe(1);
  expect(await inventoryPage.cartActionFor('Sauce Labs Backpack')).toBe('Remove');
});
