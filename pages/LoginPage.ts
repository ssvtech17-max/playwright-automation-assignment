import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private newUserSignupText: Locator;
  private nameInput: Locator;
  private emailInput: Locator;
  private signupButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newUserSignupText = page.getByText('New User Signup!');
    this.nameInput = page.locator('input[data-qa="signup-name"]');
    this.emailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
  }

  async verifyNewUserSignupVisible() {
    await expect(this.newUserSignupText).toBeVisible();
  }

  async enterName(name: string) {
    await this.nameInput.fill(name);
  }

  async enterEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async clickSignupButton() {
    await this.signupButton.click();
  }
}