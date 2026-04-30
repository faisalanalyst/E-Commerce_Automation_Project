import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  page: Page;

  menuBtn: Locator;
  logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.menuBtn = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async logout() {
    await this.menuBtn.click();
    await this.logoutLink.waitFor({ state: 'visible' });
    await this.logoutLink.click();
  }

  async verifyLoggedOut() {
    await expect(this.page).toHaveURL(/saucedemo.com/);
    await expect(this.page.locator('[data-test="login-button"]')).toBeVisible();
  }
}