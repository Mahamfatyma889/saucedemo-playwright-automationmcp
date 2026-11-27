import { expect, test } from '../fixtures/test';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-CHECK-03 — Missing postal code', async ({
  loginPage,
  inventoryPage,
  appHeader,
  cartPage,
  checkoutInformationPage,
  page,
}) => {
  await openCheckoutInformation(loginPage, inventoryPage, appHeader, cartPage);
  await checkoutInformationPage.fillInformation({ firstName: 'Alex', lastName: 'Tester' });
  await checkoutInformationPage.continue();

  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  expect(await checkoutInformationPage.errorText()).toBe('Error: Postal Code is required');
});
