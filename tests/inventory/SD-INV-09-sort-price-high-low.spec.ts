import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';
import { productNamesByPriceDescending } from '../data/products';

test('SD-INV-09 — Sort prices high to low', async ({ loginPage, inventoryPage }) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.sortBy('hilo');

  const prices = (await inventoryPage.productPrices()).map((price) => Number(price.slice(1)));
  expect(prices).toEqual([...prices].sort((left, right) => right - left));
  expect(await inventoryPage.productNames()).toEqual(productNamesByPriceDescending);
});
