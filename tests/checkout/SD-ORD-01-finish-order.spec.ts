import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-ORD-01 — Finish simulated order', async ({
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
  await checkoutOverviewPage.finish();

  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  const confirmation = await checkoutCompletePage.confirmation();
  expect(confirmation.heading).toBe('Thank you for your order!');
  expect(confirmation.message).toContain('Your order has been dispatched');
  expect(await appHeader.cartCount()).toBe(0);
});
