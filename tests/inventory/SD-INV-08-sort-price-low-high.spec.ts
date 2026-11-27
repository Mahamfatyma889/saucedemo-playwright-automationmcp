import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';
import { productNamesByPriceAscending } from '../data/products';

test('SD-INV-08 — Sort prices low to high', async ({ loginPage, inventoryPage }) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.sortBy('lohi');

  const prices = (await inventoryPage.productPrices()).map((price) => Number(price.slice(1)));
  expect(prices).toEqual([...prices].sort((left, right) => left - right));
  expect(await inventoryPage.productNames()).toEqual(productNamesByPriceAscending);
});
