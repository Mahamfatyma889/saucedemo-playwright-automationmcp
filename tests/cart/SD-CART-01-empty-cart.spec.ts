import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-CART-01 — Empty cart and continue shopping', async ({
  loginPage,
  appHeader,
  cartPage,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await appHeader.openCart();

  await expect(page).toHaveURL(/\/cart\.html$/);
  expect(await cartPage.items()).toEqual([]);

  await cartPage.continueShopping();
  await expect(page).toHaveURL(/\/inventory\.html$/);
});
