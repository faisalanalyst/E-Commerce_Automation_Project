import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  page: Page;
  cartItems: Locator;
  cartItemNames: Locator;
  addToCartButtons: Locator;
  productNames: Locator;
  cartIcon : Locator;
  goBack : Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
    this.addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.goBack = page.locator('[data-test="continue-shopping"]');
  }

   // 🔹 Add products and store names
  async addProductsAndGetNames(count: number) {
  const names: string[] = [];

  const items = this.page.locator('.inventory_item');

  for (let i = 0; i < count; i++) {
    const item = items.nth(i);

    const name = await item.locator('.inventory_item_name').textContent();
    names.push(name?.trim() || '');

    await item.locator('button').click(); // click button inside same item
  }

  return names;
}

  // 🔹 Go to cart
  async goToCart() {
    await this.cartIcon.click();
  }

  // 🔹 Verify cart page loaded
  async verifyCartPageLoaded() {
    await expect(this.page).toHaveURL(/cart.html/);
  }

  // 🔹 Get cart count
  async getCartItemCount() {
    return await this.cartItems.count();
  }

  // 🔹 Verify count
  async verifyItemCount(expectedCount: number) {
    await expect(this.cartItems).toHaveCount(expectedCount);
  }

  // 🔹 Get cart product names
  async getCartItemNames() {
    return (await this.cartItemNames.allTextContents()).map(p => p.trim());
  }

  // 🔹 Verify products (SAFE comparison)
  async verifyProducts(expectedProducts: string[]) {
    const actualProducts = await this.getCartItemNames();

    for (const product of expectedProducts) {
      expect(actualProducts).toContain(product.trim());
    }
  }

  // 🔹 Verify continue shopping button
  async backToProductsScreen() {
    await this.goBack.click();
  }
}