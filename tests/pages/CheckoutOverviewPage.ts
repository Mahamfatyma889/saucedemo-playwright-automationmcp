import { type Locator, type Page } from '@playwright/test';
import { type CartItem } from './CartPage';

export interface CheckoutTotals {
  itemTotal: string;
  tax: string;
  total: string;
}

export interface CheckoutSummary {
  paymentInformation: string;
  shippingInformation: string;
  totals: CheckoutTotals;
}

export class CheckoutOverviewPage {
  private readonly overviewHeadingLocator: Locator;
  private readonly itemRows: Locator;
  private readonly paymentInformationValue: Locator;
  private readonly shippingInformationValue: Locator;
  private readonly itemTotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  constructor(private readonly page: Page) {
    this.overviewHeadingLocator = this.page.getByRole('heading', {
      name: 'Checkout: Overview',
    });
    this.itemRows = this.page.locator('.cart_item');
    this.paymentInformationValue = this.page.locator('.summary_info .summary_value_label').nth(0);
    this.shippingInformationValue = this.page.locator('.summary_info .summary_value_label').nth(1);
    this.itemTotalLabel = this.page.locator('.summary_subtotal_label');
    this.taxLabel = this.page.locator('.summary_tax_label');
    this.totalLabel = this.page.locator('.summary_total_label');
    this.finishButton = this.page.locator('[data-test="finish"]');
    this.cancelButton = this.page.locator('[data-test="cancel"]');
  }

  overviewHeading(): Locator {
    return this.overviewHeadingLocator;
  }

  itemRow(name: string): Locator {
    return this.itemRows.filter({ hasText: name });
  }

  async items(): Promise<CartItem[]> {
    const items: CartItem[] = [];
    const rowCount = await this.itemRows.count();

    for (let index = 0; index < rowCount; index += 1) {
      const row = this.itemRows.nth(index);
      const quantityText = await row.locator('.cart_quantity').innerText();
      const quantity = Number(quantityText);

      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        throw new Error(`Unexpected checkout item quantity: "${quantityText}".`);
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

  async paymentInformation(): Promise<string> {
    return this.paymentInformationValue.innerText();
  }

  async shippingInformation(): Promise<string> {
    return this.shippingInformationValue.innerText();
  }

  async totals(): Promise<CheckoutTotals> {
    return {
      itemTotal: await this.summaryAmount(this.itemTotalLabel, 'Item total'),
      tax: await this.summaryAmount(this.taxLabel, 'Tax'),
      total: await this.summaryAmount(this.totalLabel, 'Total'),
    };
  }

  async summary(): Promise<CheckoutSummary> {
    return {
      paymentInformation: await this.paymentInformation(),
      shippingInformation: await this.shippingInformation(),
      totals: await this.totals(),
    };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  private async summaryAmount(locator: Locator, label: string): Promise<string> {
    const text = await locator.innerText();
    const prefix = `${label}:`;

    if (!text.startsWith(prefix)) {
      throw new Error(`Unexpected ${label.toLowerCase()} label: "${text}".`);
    }

    const amount = text.slice(prefix.length).trim();

    if (amount.length === 0) {
      throw new Error(`The ${label.toLowerCase()} amount is missing.`);
    }

    return amount;
  }
}
