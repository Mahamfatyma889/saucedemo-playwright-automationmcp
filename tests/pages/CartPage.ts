import { type Locator, type Page } from '@playwright/test';

export interface CartItem {
  name: string;
  description: string;
  price: string;
  quantity: number;
}

export class CartPage {
  private readonly cartRows: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.cartRows = this.page.locator('.cart_item');
    this.continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
  }

  async items(): Promise<CartItem[]> {
    const items: CartItem[] = [];
    const rowCount = await this.cartRows.count();

    for (let index = 0; index < rowCount; index += 1) {
      const row = this.cartRows.nth(index);
      const quantityText = await row.locator('.cart_quantity').innerText();
      const quantity = Number(quantityText);

      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        throw new Error(`Unexpected cart quantity: "${quantityText}".`);
      }

      items.push({
        name: await row.locator('.inventory_item_name').innerText(),
        description: await row.locator('.inventory_item_desc').innerText(),
        price: await row.locator('.inventory_item_price').innerText(),
        quantity,
      });
    }

    return items;
  }

  async removeItem(name: string): Promise<void> {
    await this.itemRow(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  itemRow(name: string): Locator {
    return this.cartRows.filter({ hasText: name });
  }
}
