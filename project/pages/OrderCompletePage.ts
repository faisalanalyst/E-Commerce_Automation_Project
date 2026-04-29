import { Page, Locator, expect } from '@playwright/test';

export class OrderCompletePage {
  page: Page;

  finishBtn: Locator;
  successMessage: Locator;
  backHomeBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    this.finishBtn = page.locator('[data-test="finish"]');
    this.successMessage = page.locator('.complete-header');
    this.backHomeBtn = page.locator('[data-test="back-to-products"]');
  }

  async placeAnOrder() {
    await this.finishBtn.click();
  }

  async verifySuccessMessage() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.successMessage).toHaveText('Thank you for your order!');
  }

  async goBackToProducts() {
    await this.backHomeBtn.click();
    await expect(this.page).toHaveURL(/inventory.html/);
  }
}