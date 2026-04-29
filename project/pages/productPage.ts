import { Page, Locator } from '@playwright/test';

export class ProductPage {
    private page: Page;
    addToCartBtnfirst: Locator;
    addToCartBtnsecond: Locator;
    clickProductTitle: Locator;
    addToCartButtons: Locator;
    removeCart: Locator;
    cartIcon : Locator;

  constructor(page: Page) {
    this.page = page;

    // Locators
    this.addToCartBtnfirst = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    this.addToCartBtnsecond = page.locator('#add-to-cart');
    this.clickProductTitle = page.locator('[data-test="inventory-item-name"]', {
  hasText: 'Sauce Labs Backpack'
});
    this.addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    this.removeCart = page.locator('[data-test="remove-sauce-labs-bike-light"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
  }

  // Actions
  async addToCartfirst() {
    await this.addToCartBtnfirst.click();
  }

  async addToCartsecond() {
    await this.addToCartBtnsecond.click();
  }

  async goToProductscreen() {
    await this.clickProductTitle.first().click();
  }

  async addProducts(count: number) {
  const total = await this.addToCartButtons.count();

  for (let i = 0; i < Math.min(count, total); i++) {
    await this.addToCartButtons.nth(i).click();
  }
}

  async getCartCount() {
    return await this.cartIcon.textContent();
  }

  async removeProductFromCart() {
    await this.removeCart.click();
  }
}