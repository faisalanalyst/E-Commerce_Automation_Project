import { test, expect } from '../fixtures/baseTest';
import { HomePage } from '../pages/HomePage';

test.describe('Login & Logout Tests', () => {

  // ✅ Positive: Logout to the system
  test('User should logout successfully', async ({ loggedInPage }) => {
    const homePage = new HomePage(loggedInPage);

    await homePage.logout();
    await homePage.verifyLoggedOut();
  });

});