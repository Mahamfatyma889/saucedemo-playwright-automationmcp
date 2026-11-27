import { demoAccounts, type DemoAccount } from '../data/accounts';
import type { LoginPage } from '../pages/LoginPage';

export async function loginWithAccount(
  loginPage: LoginPage,
  account: DemoAccount,
): Promise<void> {
  await loginPage.goto();
  await loginPage.login(account.username, account.password);
}

export async function loginAsStandardUser(loginPage: LoginPage): Promise<void> {
  await loginWithAccount(loginPage, demoAccounts.standardUser);
}
