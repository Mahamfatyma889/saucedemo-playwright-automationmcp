import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-E2E-01 — Login to complete one-item order (Workflow A)', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  checkoutCompletePage,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await appHeader.openCart();
  await cartPage.checkout();
  await checkoutInformationPage.fillInformation(validCheckoutInformation);
  await checkoutInformationPage.continue();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(checkoutOverviewPage.itemRow('Sauce Labs Backpack')).toBeVisible();
  expect((await checkoutOverviewPage.items()).map(({ name }) => name)).toEqual([
    'Sauce Labs Backpack',
  ]);
  expect((await checkoutOverviewPage.totals()).total).toBe('$32.39');

  await checkoutOverviewPage.finish();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  expect((await checkoutCompletePage.confirmation()).heading).toBe('Thank you for your order!');
  expect(await appHeader.cartCount()).toBe(0);
});
