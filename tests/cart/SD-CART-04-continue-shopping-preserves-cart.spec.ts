import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-CART-04 — Continue shopping preserves cart', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await appHeader.openCart();

  await cartPage.continueShopping();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  expect(await appHeader.cartCount()).toBe(1);

  await inventoryPage.removeFromCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(0);
});
