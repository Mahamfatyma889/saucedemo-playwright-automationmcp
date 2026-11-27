import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-CHECK-05 — Valid checkout information', async ({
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
  await expect(checkoutOverviewPage.overviewHeading()).toBeVisible();
});
