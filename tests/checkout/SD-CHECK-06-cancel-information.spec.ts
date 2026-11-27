import { expect, test } from '../fixtures/test';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-CHECK-06 — Cancel checkout information', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  checkoutInformationPage,
  page,
}) => {
  await openCheckoutInformation(loginPage, inventoryPage, appHeader, cartPage);
  await checkoutInformationPage.cancel();

  await expect(page).toHaveURL(/\/cart\.html$/);
  expect(await cartPage.items()).toEqual([
    expect.objectContaining({ name: 'Sauce Labs Backpack', quantity: 1 }),
  ]);
});
