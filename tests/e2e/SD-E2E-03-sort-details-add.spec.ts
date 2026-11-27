import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';
import { productNamesByPriceAscending } from '../data/products';

test('SD-E2E-03 — Sort, open details, and add (Workflow C)', async ({
  loginPage,
  inventoryPage,
  productDetailsPage,
  appHeader,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.sortBy('lohi');

  const sortedNames = await inventoryPage.productNames();
  expect(sortedNames).toEqual(productNamesByPriceAscending);

  const selectedProduct = 'Sauce Labs Onesie';
  expect(sortedNames[0]).toBe(selectedProduct);
  const expectedProduct = (await inventoryPage.readProducts()).find(
    ({ name }) => name === selectedProduct,
  );
  await inventoryPage.openProduct(selectedProduct);
  const details = await productDetailsPage.readProduct();
  expect(details).toEqual(expectedProduct);

  await productDetailsPage.addToCart();
  expect(await appHeader.cartCount()).toBe(1);
});
