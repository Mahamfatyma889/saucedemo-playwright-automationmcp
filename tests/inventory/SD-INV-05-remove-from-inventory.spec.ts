import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-INV-05 — Remove item from inventory', async ({
  loginPage,
  inventoryPage,
  appHeader,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(1);

  await inventoryPage.removeFromCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(0);
  expect(await inventoryPage.cartActionFor('Sauce Labs Backpack')).toBe('Add to cart');
});
