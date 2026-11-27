import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-INV-04 — Add multiple distinct items', async ({
  loginPage,
  inventoryPage,
  appHeader,
}) => {
  await loginAsStandardUser(loginPage);
  const selectedProducts = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
  for (const name of selectedProducts) {
    await inventoryPage.addToCart(name);
  }

  expect(await appHeader.cartCount()).toBe(2);
  for (const name of selectedProducts) {
    expect(await inventoryPage.cartActionFor(name)).toBe('Remove');
  }

  const otherProducts = (await inventoryPage.readProducts()).filter(
    ({ name }) => !selectedProducts.includes(name),
  );
  for (const product of otherProducts) {
    expect(await inventoryPage.cartActionFor(product.name)).toBe('Add to cart');
  }
});
