import { type Locator, type Page } from '@playwright/test';

export type InventorySortOption = 'az' | 'za' | 'lohi' | 'hilo';

export interface InventoryProduct {
  name: string;
  description: string;
  price: string;
  imageAlt: string | null;
}

export class InventoryPage {
  private readonly productsHeadingLocator: Locator;
  private readonly productCards: Locator;
  private readonly sortControl: Locator;

  constructor(private readonly page: Page) {
    this.productsHeadingLocator = this.page.getByText('Products', { exact: true });
    this.productCards = page.locator('.inventory_item');
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
  }

  productsHeading(): Locator {
    return this.productsHeadingLocator;
  }

  async readProducts(): Promise<InventoryProduct[]> {
    const products: InventoryProduct[] = [];
    const count = await this.productCards.count();

    for (let index = 0; index < count; index += 1) {
      const card = this.productCards.nth(index);

      products.push({
        name: await card.locator('.inventory_item_name').innerText(),
        description: await card.locator('.inventory_item_desc').innerText(),
        price: await card.locator('.inventory_item_price').innerText(),
        imageAlt: await card.locator('.inventory_item_img img').getAttribute('alt'),
      });
    }

    return products;
  }

  async productNames(): Promise<string[]> {
    const products = await this.readProducts();
    return products.map(({ name }) => name);
  }

  async productPrices(): Promise<string[]> {
    const products = await this.readProducts();
    return products.map(({ price }) => price);
  }

  async sortBy(option: InventorySortOption): Promise<void> {
    await this.sortControl.selectOption(option);
  }

  async openProduct(name: string): Promise<void> {
    await this.productCard(name).locator('.inventory_item_name').click();
  }

  async addToCart(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(name: string): Promise<void> {
    await this.productCard(name).getByRole('button', { name: 'Remove' }).click();
  }

  async cartActionFor(name: string): Promise<'Add to cart' | 'Remove' | null> {
    const card = this.productCard(name);
    const addToCartButton = card.getByRole('button', { name: 'Add to cart', exact: true });
    const removeButton = card.getByRole('button', { name: 'Remove', exact: true });
    const [addToCartVisible, removeVisible] = await Promise.all([
      addToCartButton.isVisible(),
      removeButton.isVisible(),
    ]);

    if (addToCartVisible === removeVisible) {
      return null;
    }

    return addToCartVisible ? 'Add to cart' : 'Remove';
  }

  private productCard(name: string): Locator {
    return this.productCards.filter({ hasText: name });
  }
}
