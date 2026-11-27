import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-DETAIL-01 — Product details content', async ({
  loginPage,
  inventoryPage,
  productDetailsPage,
}) => {
  await loginAsStandardUser(loginPage);
  const inventoryProducts = await inventoryPage.readProducts();
  const selectedProducts = inventoryProducts.slice(0, 2);

  for (const product of selectedProducts) {
    await inventoryPage.openProduct(product.name);

    expect(await productDetailsPage.readProduct()).toEqual({
      name: product.name,
      description: product.description,
      price: product.price,
      imageAlt: product.imageAlt,
    });
    expect(await productDetailsPage.cartAction()).toBe('Add to cart');

    await productDetailsPage.backToProducts();
  }
});
