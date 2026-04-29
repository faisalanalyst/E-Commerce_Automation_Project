import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Page } from '@playwright/test';

type MyFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await page.waitForURL('**/inventory.html');

    await use(page);
  },
});

export { expect };