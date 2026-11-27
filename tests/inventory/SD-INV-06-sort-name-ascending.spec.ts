import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';
import { productNamesAscending } from '../data/products';

test('SD-INV-06 — Sort names A to Z', async ({ loginPage, inventoryPage }) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.sortBy('az');

  expect(await inventoryPage.productNames()).toEqual(productNamesAscending);
});
