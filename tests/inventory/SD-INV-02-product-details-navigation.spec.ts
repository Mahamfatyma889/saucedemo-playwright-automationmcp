import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-INV-02 — Each product opens matching details', async ({
  loginPage,
  inventoryPage,
  productDetailsPage,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  const inventoryProducts = await inventoryPage.readProducts();

  for (const product of inventoryProducts) {
    await inventoryPage.openProduct(product.name);

    const details = await productDetailsPage.readProduct();
    expect(details).toEqual({
      name: product.name,
      description: product.description,
      price: product.price,
      imageAlt: product.imageAlt,
    });

    await productDetailsPage.backToProducts();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    expect(await inventoryPage.readProducts()).toHaveLength(6);
  }
});
