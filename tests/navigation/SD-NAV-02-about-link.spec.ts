import { expect, test } from '../fixtures/test';
import { loginAsStandardUser } from '../helpers/authentication';

test('SD-NAV-02 — About link destination and target', async ({
  loginPage,
  appHeader,
  sideMenu,
}) => {
  await loginAsStandardUser(loginPage);
  await appHeader.openMenu();

  expect(await sideMenu.aboutHref()).toBe('https://saucelabs.com/');
  expect(await sideMenu.aboutTarget()).toBeNull();
});
