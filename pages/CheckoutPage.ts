import { Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  firstName = () => this.page.locator('[data-test="firstName"]');
  lastName = () => this.page.locator('[data-test="lastName"]');
  postalCode = () => this.page.locator('[data-test="postalCode"]');
  continueButton = () => this.page.locator('[data-test="continue"]');
  finishButton = () => this.page.locator('[data-test="finish"]');
  successHeader = () => this.page.locator('.complete-header');

  async fillCheckoutForm(firstName: string, lastName: string, postalCode: string) {
    await this.firstName().fill(firstName);
    await this.lastName().fill(lastName);
    await this.postalCode().fill(postalCode);
    await this.continueButton().click();
  }

  async finishOrder() {
    await this.finishButton().click();
  }
}