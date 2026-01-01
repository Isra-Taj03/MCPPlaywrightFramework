import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  checkoutButton = () => this.page.locator('[data-test="checkout"]');

  async checkout() {
    await this.checkoutButton().click();
  }
}