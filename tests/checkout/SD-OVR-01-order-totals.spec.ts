import { expect, test } from '../fixtures/test';
import { validCheckoutInformation } from '../data/checkout';
import { openCheckoutInformation } from '../helpers/checkout';

test('SD-OVR-01 — Overview items and totals', async ({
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
  expect(await checkoutOverviewPage.items()).toEqual([
    expect.objectContaining({
      name: 'Sauce Labs Backpack',
      price: '$29.99',
      quantity: 1,
    }),
  ]);

  const summary = await checkoutOverviewPage.summary();
  expect(summary.paymentInformation).toBe('SauceCard #31337');
  expect(summary.shippingInformation).toBe('Free Pony Express Delivery!');
  expect(summary.totals).toEqual({
    itemTotal: '$29.99',
    tax: '$2.40',
    total: '$32.39',
  });
  const toCents = (amount: string): number => Math.round(Number(amount.slice(1)) * 100);
  expect(toCents(summary.totals.total)).toBe(
    toCents(summary.totals.itemTotal) + toCents(summary.totals.tax),
  );
});
