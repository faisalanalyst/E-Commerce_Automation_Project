import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests', () => {

  // ✅ Positive Test Case
  test('Valid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveTitle('Swag Labs');
  });

  // ❌ Negative Test Case - Wrong Email
  test('Invalid Login - Wrong Email', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('wrong@test.com', 'secret_sauce');

    await expect(loginPage.errorMsgforvalidation).toBeVisible();
  });

  // ❌ Negative Test Case - Wrong Password
  test('Invalid Login - Wrong Password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'wrongpass');

    await expect(loginPage.errorMsgforvalidation).toBeVisible();
  });

  // ❌ Negative Test Case - Empty Fields
  test('Invalid Login - Empty Fields', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '');

    await expect(loginPage.errorMsgforemptyfields).toBeVisible();
  });

});