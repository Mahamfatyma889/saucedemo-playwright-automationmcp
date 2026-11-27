import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-E2E-04 — Menu navigation and reset (Workflow D)', async ({
  loginPage,
  inventoryPage,
  appHeader,
  sideMenu,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.addToCart('Sauce Labs Bike Light');

  await appHeader.openCart();
  await expect(page).toHaveURL(/\/cart\.html$/);

  await appHeader.openMenu();
  await sideMenu.allItems();
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.productsHeading()).toBeVisible();
  await expect.poll(() => appHeader.isMenuOpen()).toBe(false);
  await appHeader.openMenu();
  await sideMenu.resetAppState();

  expect(await appHeader.cartCount()).toBe(0);
  expect(await inventoryPage.cartActionFor('Sauce Labs Backpack')).toBe('Add to cart');
  expect(await inventoryPage.cartActionFor('Sauce Labs Bike Light')).toBe('Add to cart');
});
