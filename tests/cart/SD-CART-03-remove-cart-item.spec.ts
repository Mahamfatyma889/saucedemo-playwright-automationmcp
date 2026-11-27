import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-CART-03 — Remove one cart item', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await appHeader.openCart();

  await cartPage.removeItem('Sauce Labs Bike Light');

  const remainingItems = await cartPage.items();
  expect(remainingItems.map(({ name }) => name)).toEqual(['Sauce Labs Backpack']);
  expect(await appHeader.cartCount()).toBe(1);
});
