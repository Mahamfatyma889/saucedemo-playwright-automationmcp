import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-SESS-02 — Protected inventory after logout', async ({
  loginPage,
  inventoryPage,
  appHeader,
  sideMenu,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await appHeader.openMenu();
  await sideMenu.logout();
  await loginPage.gotoProtectedRoute('/inventory.html');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  expect(await inventoryPage.readProducts()).toEqual([]);
  expect(await loginPage.isErrorVisible()).toBe(true);
  expect(await loginPage.errorText()).toMatch(/access|log(?:ged)? in|authenticat/i);
});
