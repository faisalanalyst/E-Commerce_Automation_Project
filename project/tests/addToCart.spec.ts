import { test, expect } from '../fixtures/baseTest';
import { ProductPage } from '../pages/productPage';

test.describe('Add to Cart Tests', () => {

  // ✅ Positive: Add product successfully
  test('Add product to cart', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage);
    await productPage.addToCartfirst();
  });

  // ✅ Positive: Add product successfully from product screen
  test('Go to product screen and add to cart', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage );
    await expect(productPage.clickProductTitle.first()).toBeVisible();
    await productPage.goToProductscreen();
    await productPage.addToCartsecond();
  });

  // ✅ Positive: Count the products added to cart
  test('Count added products in cart', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage);
    await expect(loggedInPage).toHaveTitle('Swag Labs');
    await expect(productPage.addToCartButtons.first()).toBeVisible();
    await productPage.addProducts(3);
    await expect(productPage.cartIcon).toHaveText('3');
  });

  // ❌ Negative: Remove product successfully
  test('Remove product from cart', async ({ loggedInPage }) => {
    const productPage = new ProductPage(loggedInPage);
    await productPage.addToCartfirst();
    await productPage.removeProductFromCart();

  });

});