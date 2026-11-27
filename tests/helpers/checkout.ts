import type { AppHeader } from '../components/AppHeader';
import type { CartPage } from '../pages/CartPage';
import type { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import type { InventoryPage } from '../pages/InventoryPage';
import type { LoginPage } from '../pages/LoginPage';
import { loginAsStandardUser } from './authentication';

const DEFAULT_CHECKOUT_PRODUCT = 'Sauce Labs Backpack';

export async function openCheckoutInformation(
  loginPage: LoginPage,
  inventoryPage: InventoryPage,
  appHeader: AppHeader,
  cartPage: CartPage,
  productName = DEFAULT_CHECKOUT_PRODUCT,
): Promise<void> {
  await loginAsStandardUser(loginPage);
  await inventoryPage.addToCart(productName);
  await appHeader.openCart();
  await cartPage.checkout();
}
