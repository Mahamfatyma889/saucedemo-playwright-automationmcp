import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-NAV-01 — All Items menu action', async ({
  loginPage,
  inventoryPage,
  appHeader,
  sideMenu,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await inventoryPage.openProduct('Sauce Labs Backpack');
  await appHeader.openMenu();
  await sideMenu.allItems();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect.poll(() => appHeader.isMenuOpen()).toBe(false);
  expect((await inventoryPage.readProducts()).map(({ name }) => name)).toContain(
    'Sauce Labs Backpack',
  );
});
