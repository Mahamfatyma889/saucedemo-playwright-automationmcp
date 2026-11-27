import { type Locator, type Page } from '@playwright/test';

export interface ProductDetails {
  name: string;
  description: string;
  price: string;
  imageAlt: string | null;
}

export class ProductDetailsPage {
  private readonly name: Locator;
  private readonly description: Locator;
  private readonly price: Locator;
  private readonly image: Locator;
  private readonly addToCartButton: Locator;
  private readonly removeButton: Locator;
  private readonly backToProductsButton: Locator;

  constructor(private readonly page: Page) {
    this.name = this.page.locator('.inventory_details_name');
    this.description = this.page.locator('.inventory_details_desc');
    this.price = this.page.locator('.inventory_details_price');
    this.image = this.page.locator('.inventory_details_img');
    this.addToCartButton = this.page.locator('[data-test="add-to-cart"]');
    this.removeButton = this.page.locator('[data-test="remove"]');
    this.backToProductsButton = this.page.locator('[data-test="back-to-products"]');
  }

  async readProduct(): Promise<ProductDetails> {
    return {
      name: await this.name.innerText(),
      description: await this.description.innerText(),
      price: await this.price.innerText(),
      imageAlt: await this.image.getAttribute('alt'),
    };
  }

  async cartAction(): Promise<'Add to cart' | 'Remove' | null> {
    const [addToCartVisible, removeVisible] = await Promise.all([
      this.addToCartButton.isVisible(),
      this.removeButton.isVisible(),
    ]);

    if (addToCartVisible === removeVisible) {
      return null;
    }

    return addToCartVisible ? 'Add to cart' : 'Remove';
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
