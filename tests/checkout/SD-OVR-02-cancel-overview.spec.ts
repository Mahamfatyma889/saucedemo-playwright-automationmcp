import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-OVR-02 — Cancel from overview', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  page,
}) => {
  await openCheckoutInformation(loginPage, inventoryPage, appHeader, cartPage);
  await checkoutInformationPage.fillInformation(validCheckoutInformation);
  await checkoutInformationPage.continue();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(checkoutOverviewPage.itemRow('Sauce Labs Backpack')).toBeVisible();
  await checkoutOverviewPage.cancel();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.productsHeading()).toBeVisible();
  expect(await appHeader.cartCount()).toBe(1);

  await appHeader.openCart();
  await expect(cartPage.itemRow('Sauce Labs Backpack')).toBeVisible();
  expect(await cartPage.items()).toEqual([
    expect.objectContaining({ name: 'Sauce Labs Backpack', quantity: 1 }),
  ]);
});
