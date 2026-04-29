import { test, expect } from '../fixtures/baseTest';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CartPage } from '../pages/cartPage';
import { OrderCompletePage } from '../pages/OrderCompletePage';

test.describe('Checkout Page Tests', () => {

  // ✅ Positive: Checkout with valid data
  test('Checkout with valid data', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    await cartPage.addProductsAndGetNames(1);
    await cartPage.goToCart();
    await checkoutPage.clickCheckout();

    await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
    await checkoutPage.clickContinue();

    await expect(loggedInPage).toHaveURL(/checkout-step-two/);
  });

  // ❌ Negative: Empty First Name
  test('Error when first name is empty', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    await cartPage.addProductsAndGetNames(1);
    await cartPage.goToCart();
    await checkoutPage.clickCheckout();

    await checkoutPage.fillCheckoutForm('', 'Doe', '12345');
    await checkoutPage.clickContinue();

    await checkoutPage.verifyError('Error: First Name is required');
  });

  // ❌ Negative: Empty Last Name
  test('Error when last name is empty', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    await cartPage.addProductsAndGetNames(1);
    await cartPage.goToCart();
    await checkoutPage.clickCheckout();

    await checkoutPage.fillCheckoutForm('John', '', '12345');
    await checkoutPage.clickContinue();

    await checkoutPage.verifyError('Error: Last Name is required');
  });

  // ❌ Negative: Empty Postal Code
  test('Error when postal code is empty', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    await cartPage.addProductsAndGetNames(1);
    await cartPage.goToCart();
    await checkoutPage.clickCheckout();

    await checkoutPage.fillCheckoutForm('John', 'Doe', '');
    await checkoutPage.clickContinue();

    await checkoutPage.verifyError('Error: Postal Code is required');
  });

  // ❌ Negative: All fields empty
  test('Error when all fields are empty', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    await cartPage.addProductsAndGetNames(1);
    await cartPage.goToCart();
    await checkoutPage.clickCheckout();

    await checkoutPage.fillCheckoutForm('', '', '');
    await checkoutPage.clickContinue();

    await checkoutPage.verifyError('Error: First Name is required');
  });

  // ✅ Positive: Click cancel button
  test('Click cancel to go back', async ({ loggedInPage }) => {
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    await cartPage.addProductsAndGetNames(1);
    await cartPage.goToCart();
    await checkoutPage.clickCheckout();
    await checkoutPage.clickCancel();

    await expect(loggedInPage).toHaveURL(/cart.html/);
  });

  // ✅ Positive: Complete your order and check
  test('Complete order and verify success', async ({ loggedInPage }) => {
  const cartPage = new CartPage(loggedInPage);
  const checkoutPage = new CheckoutPage(loggedInPage);
  const orderPage = new OrderCompletePage(loggedInPage);

  await cartPage.addProductsAndGetNames(1);
  await cartPage.goToCart();
  await checkoutPage.clickCheckout();

  await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
  await checkoutPage.clickContinue();

  await expect(loggedInPage).toHaveURL(/checkout-step-two/);

  await orderPage.placeAnOrder()
  await orderPage.verifySuccessMessage();
  await orderPage.goBackToProducts();
});

});