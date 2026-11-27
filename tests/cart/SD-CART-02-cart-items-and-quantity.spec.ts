import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-CART-02 — Cart rows and quantity', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await appHeader.openCart();

  const items = await cartPage.items();
  expect(items.map(({ name }) => name)).toEqual([
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
  ]);
  expect(items.map(({ quantity }) => quantity)).toEqual([1, 1]);
  expect(items.map(({ price }) => price)).toEqual(['$29.99', '$9.99']);
  expect(items.every(({ description }) => description.length > 0)).toBe(true);
  expect(await appHeader.cartCount()).toBe(2);
});
