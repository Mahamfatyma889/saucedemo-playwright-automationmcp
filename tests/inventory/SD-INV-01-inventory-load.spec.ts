import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';
import { productNamesAscending } from '../data/products';

test('SD-INV-01 — Inventory loads six products', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  page,
}) => {
  await loginAsStandardUser(loginPage);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page).toHaveTitle('Swag Labs');
  await expect(inventoryPage.productsHeading()).toBeVisible();

  const products = await inventoryPage.readProducts();
  expect(products).toHaveLength(6);
  expect(products.map(({ name }) => name)).toEqual(productNamesAscending);
  expect(products.every(({ description }) => description.length > 0)).toBe(true);
  expect(products.every(({ price }) => /^\$\d+\.\d{2}$/.test(price))).toBe(true);
  expect(products.every(({ imageAlt, name }) => imageAlt === name)).toBe(true);
  for (const product of products) {
    expect(await inventoryPage.cartActionFor(product.name)).toBe('Add to cart');
  }

  await inventoryPage.sortBy('az');
  await inventoryPage.addToCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(1);
  expect(await inventoryPage.cartActionFor('Sauce Labs Backpack')).toBe('Remove');
  await inventoryPage.removeFromCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(0);
  expect(await inventoryPage.cartActionFor('Sauce Labs Backpack')).toBe('Add to cart');

  await appHeader.openCart();
  expect(await cartPage.items()).toEqual([]);
});
