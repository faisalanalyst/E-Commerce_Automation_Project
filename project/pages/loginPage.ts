import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMsgforemptyfields: Locator;
    readonly errorMsgforvalidation: Locator;

  constructor(page: Page) {
    this.page = page;

    // Locators
    this.emailInput = page.locator('//input[@placeholder="Username"]');
    this.passwordInput = page.locator('//input[@placeholder="Password"]');
    this.loginButton = page.locator('//input[@type="submit"]');
    this.errorMsgforemptyfields = page.getByText('Epic sadface: Username is required');
    this.errorMsgforvalidation = page.getByText('Epic sadface: Username and password do not match any user in this service');
  }

  // Actions
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

   async getErrorMessage() {
    return await this.errorMsgforemptyfields.textContent();
  }
}