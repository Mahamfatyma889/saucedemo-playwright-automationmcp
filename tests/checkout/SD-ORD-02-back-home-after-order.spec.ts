import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-ORD-02 — Back Home after completion', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  checkoutCompletePage,
  page,
}) => {
  await openCheckoutInformation(loginPage, inventoryPage, appHeader, cartPage);
  await checkoutInformationPage.fillInformation(validCheckoutInformation);
  await checkoutInformationPage.continue();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
  await checkoutOverviewPage.finish();
  await checkoutCompletePage.backHome();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  expect(await appHeader.cartCount()).toBe(0);
  const products = await inventoryPage.readProducts();
  expect(products).toHaveLength(6);
  for (const product of products) {
    expect(await inventoryPage.cartActionFor(product.name)).toBe('Add to cart');
  }
});
