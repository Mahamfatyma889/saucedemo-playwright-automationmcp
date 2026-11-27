import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-NAV-03 — Reset App State', async ({
  loginPage,
  inventoryPage,
  appHeader,
  sideMenu,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await appHeader.openMenu();
  await sideMenu.resetAppState();

  expect(await appHeader.cartCount()).toBe(0);
  await sideMenu.allItems();
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await inventoryPage.addToCart('Sauce Labs Backpack');
  expect(await appHeader.cartCount()).toBe(1);
});
