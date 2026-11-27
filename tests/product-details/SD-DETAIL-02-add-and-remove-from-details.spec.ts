import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-DETAIL-02 — Add/remove from product details', async ({
  loginPage,
  inventoryPage,
  productDetailsPage,
  appHeader,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.openProduct('Sauce Labs Backpack');

  await productDetailsPage.addToCart();
  expect(await appHeader.cartCount()).toBe(1);
  expect(await productDetailsPage.cartAction()).toBe('Remove');

  await productDetailsPage.removeFromCart();
  expect(await appHeader.cartCount()).toBe(0);
  expect(await productDetailsPage.cartAction()).toBe('Add to cart');

  await productDetailsPage.backToProducts();
  await expect(page).toHaveURL(/\/inventory\.html$/);
});
