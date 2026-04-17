import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  private page: Page;
  private homeLogo: Locator;
  private signupLoginLink: Locator;
  private loggedInText: Locator;
  private deleteAccountLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLogo = page.locator('img[alt="Website for automation practice"]');
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.loggedInText = page.locator('li:has-text("Logged in as")');
    this.deleteAccountLink = page.locator('//a[@href="/delete_account"]');
  }

  async navigateToHomePage() {
    await this.page.goto('/');
  }

  async verifyHomePageIsVisible() {
    await expect(this.homeLogo).toBeVisible();
  }

  async clickSignUpLogin() {
    await this.signupLoginLink.click();
  }

  async verifyLoggedIn(username: string) {
    await expect(this.loggedInText).toBeVisible();
    await expect(this.loggedInText).toContainText(username);
  }

  async clickDeleteAccount() {
    await this.deleteAccountLink.click();
  }
}