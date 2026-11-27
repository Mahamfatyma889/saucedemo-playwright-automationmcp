import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-E2E-05 — Logout and protected-page attempt (Workflow E)', async ({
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

  await loginPage.gotoProtectedRoute('/inventory.html');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  const warning = page.getByRole('alert');
  await expect(warning).toBeVisible();
  await expect(warning).toContainText(/access|log(?:ged)? in|authenticat/i);
});
