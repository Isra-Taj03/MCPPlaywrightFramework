import { Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  inventoryItems = () => this.page.locator('.inventory_item');
  cartButton = () => this.page.locator('.shopping_cart_link');

  async addFirstItemToCart() {
    const addButtons = this.page.locator('[data-test^="add-to-cart-"]');
    await addButtons.first().click();
  }

  async gotoCart() {
    await this.cartButton().click();
  }
}