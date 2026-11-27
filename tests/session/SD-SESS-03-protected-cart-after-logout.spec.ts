import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-SESS-03 — Protected cart after logout', async ({
  loginPage,
  cartPage,
  appHeader,
  sideMenu,
  page,
}) => {
  await loginAsStandardUser(loginPage);
  await appHeader.openMenu();
  await sideMenu.logout();
  await loginPage.gotoProtectedRoute('/cart.html');

  await expect(page).toHaveURL('https://www.saucedemo.com/');
  expect(await cartPage.items()).toEqual([]);
  expect(await loginPage.isErrorVisible()).toBe(true);
  expect(await loginPage.errorText()).toMatch(/access|log(?:ged)? in|authenticat/i);
});
