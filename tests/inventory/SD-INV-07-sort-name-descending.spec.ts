import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';
import { productNamesDescending } from '../data/products';

test('SD-INV-07 — Sort names Z to A', async ({ loginPage, inventoryPage }) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.sortBy('za');

  expect(await inventoryPage.productNames()).toEqual(productNamesDescending);
});
