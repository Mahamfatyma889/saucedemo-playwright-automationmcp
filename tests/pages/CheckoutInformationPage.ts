import { type Locator, type Page } from '@playwright/test';

export interface CheckoutInformation {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutInformationPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;
  private readonly errorAlert: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = this.page.locator('[data-test="firstName"]');
    this.lastNameInput = this.page.locator('[data-test="lastName"]');
    this.postalCodeInput = this.page.locator('[data-test="postalCode"]');
    this.continueButton = this.page.locator('[data-test="continue"]');
    this.cancelButton = this.page.locator('[data-test="cancel"]');
    this.errorAlert = this.page.locator('[data-test="error"]');
  }

  async fillInformation(information: Partial<CheckoutInformation>): Promise<void> {
    if (information.firstName !== undefined) {
      await this.firstNameInput.fill(information.firstName);
    }

    if (information.lastName !== undefined) {
      await this.lastNameInput.fill(information.lastName);
    }

    if (information.postalCode !== undefined) {
      await this.postalCodeInput.fill(information.postalCode);
    }
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async errorText(): Promise<string | null> {
    if ((await this.errorAlert.count()) === 0) {
      return null;
    }

    return this.errorAlert.innerText();
  }
}
