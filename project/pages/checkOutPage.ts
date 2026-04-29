import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  page: Page;

  firstName: Locator;
  lastName: Locator;
  postalCode: Locator;
  continueBtn: Locator;
  checkoutBtn: Locator;
  cancelBtn: Locator;
  errorMsg: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.cancelBtn = page.locator('[data-test="cancel"]');
    this.errorMsg = page.locator('[data-test="error"]');
  }

  // 🔹 Fill checkout form
  async fillCheckoutForm(first: string, last: string, zip: string) {
    await this.firstName.waitFor({ state: 'visible' });
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
  }

  // 🔹 Click continue
  async clickContinue() {
    await this.continueBtn.click();
  }

  // 🔹 Click checkout
  async clickCheckout() {
    await this.checkoutBtn.click();
  }

  // 🔹 Click cancel
  async clickCancel() {
    await this.cancelBtn.click();
  }

  // 🔹 Verify error
  async verifyError(expectedMessage: string) {
    await expect(this.errorMsg).toBeVisible();
    await expect(this.errorMsg).toContainText(expectedMessage);
  }
}