import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-E2E-02 — Add multiple, remove one, and checkout (Workflow B)', async ({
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
  await inventoryPage.addToCart('Sauce Labs Bike Light');
  await appHeader.openCart();
  await cartPage.removeItem('Sauce Labs Bike Light');

  expect((await cartPage.items()).map(({ name }) => name)).toEqual([
    'Sauce Labs Backpack',
  ]);
  await cartPage.checkout();
  await checkoutInformationPage.fillInformation(validCheckoutInformation);
  await checkoutInformationPage.continue();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(checkoutOverviewPage.itemRow('Sauce Labs Backpack')).toBeVisible();
  expect((await checkoutOverviewPage.items()).map(({ name }) => name)).toEqual([
    'Sauce Labs Backpack',
  ]);

  await checkoutOverviewPage.finish();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  expect((await checkoutCompletePage.confirmation()).heading).toBe('Thank you for your order!');
});
