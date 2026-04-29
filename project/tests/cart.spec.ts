import { test, expect } from '../fixtures/baseTest';
import { CartPage } from '../pages/cartPage';

test.describe('Cart Screen Tests', () => {

  // ✅ Verify navigation to cart page
  test('Click cart and navigate to cart screen', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    await cartPage.goToCart();
    await cartPage.verifyCartPageLoaded();
  });

  // ✅ Verify the products names
  test('Verify added products in cart', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const expectedProducts = await cartPage.addProductsAndGetNames(2);
    await cartPage.goToCart();
    await cartPage.verifyCartPageLoaded();
    await cartPage.verifyProducts(expectedProducts);
    await cartPage.verifyItemCount(2);
  });

  // ❌ Verify the cart count
  test('Verify empty cart when no product added', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    await loggedInPage.goto('https://www.saucedemo.com/cart.html');
    await cartPage.verifyCartPageLoaded();
    await cartPage.verifyItemCount(0);
  });

  // ✅ Go back to prodcuts page
  test('Verify continue shopping button', async ({ loggedInPage, page }) => {
    const cartPage = new CartPage(loggedInPage);
    await cartPage.goToCart();
    await cartPage.backToProductsScreen();
    await expect(page).toHaveTitle('Swag Labs');
  });
});