import { type Locator, type Page } from '@playwright/test';

export class AppHeader {
  private readonly openMenuButton: Locator;
  private readonly closeMenuButton: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async openMenu(): Promise<void> {
    await this.openMenuButton.click();
  }

  async closeMenu(): Promise<void> {
    await this.closeMenuButton.click();
  }

  async isMenuOpen(): Promise<boolean> {
    return this.closeMenuButton.isVisible();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async cartCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) {
      return 0;
    }

    const badgeText = await this.cartBadge.innerText();
    const count = Number.parseInt(badgeText, 10);

    if (Number.isNaN(count)) {
      throw new Error(`Unexpected cart badge value: "${badgeText}".`);
    }

    return count;
  }
}
