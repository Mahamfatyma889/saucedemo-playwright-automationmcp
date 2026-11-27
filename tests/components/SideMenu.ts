import { type Locator, type Page } from '@playwright/test';

export class SideMenu {
  private readonly allItemsLink: Locator;
  private readonly dynamicCatalogLink: Locator;
  private readonly aboutLink: Locator;
  private readonly logoutLink: Locator;
  private readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
    this.dynamicCatalogLink = page.locator('[data-test="dynamic-catalog-sidebar-link"]');
    this.aboutLink = page.locator('[data-test="about-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');
  }

  async allItems(): Promise<void> {
    await this.allItemsLink.click();
  }

  async aboutHref(): Promise<string | null> {
    return this.aboutLink.getAttribute('href');
  }

  async aboutTarget(): Promise<string | null> {
    return this.aboutLink.getAttribute('target');
  }

  async dynamicCatalog(): Promise<void> {
    await this.dynamicCatalogLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.resetAppStateLink.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
