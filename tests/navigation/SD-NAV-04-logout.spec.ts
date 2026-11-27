import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-NAV-04 — Logout from side menu', async ({
  loginPage,
  inventoryPage,
  appHeader,
  sideMenu,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await appHeader.openMenu();
  await sideMenu.logout();

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  expect(await loginPage.usernameValue()).toBe('');
  expect(await loginPage.passwordValue()).toBe('');
  expect(await inventoryPage.readProducts()).toEqual([]);
});
