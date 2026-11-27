import { type Locator, type Page } from '@playwright/test';

export interface OrderConfirmation {
  heading: string;
  message: string;
}

export class CheckoutCompletePage {
  private readonly confirmationHeading: Locator;
  private readonly confirmationMessage: Locator;
  private readonly backHomeButton: Locator;

  constructor(private readonly page: Page) {
    this.confirmationHeading = this.page.getByRole('heading', {
      name: 'Thank you for your order!',
    });
    this.confirmationMessage = this.page.locator('.complete-text');
    this.backHomeButton = this.page.locator('[data-test="back-to-products"]');
  }

  async confirmation(): Promise<OrderConfirmation> {
    return {
      heading: await this.confirmationHeading.innerText(),
      message: await this.confirmationMessage.innerText(),
    };
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
