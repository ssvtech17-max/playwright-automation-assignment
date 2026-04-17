import { Page, expect, Locator } from '@playwright/test';

export class SignupPage {
  private page: Page;

  private enterAccountInfoText: Locator;
  private titleMrRadio: Locator;
  private nameInput: Locator;
  private emailInput: Locator;
  private passwordInput: Locator;
  private daysDropdown: Locator;
  private monthsDropdown: Locator;
  private yearsDropdown: Locator;

  private newsletterCheckbox: Locator;
  private specialOffersCheckbox: Locator;

  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private companyInput: Locator;
  private address1Input: Locator;
  private address2Input: Locator;
  private countryDropdown: Locator;
  private stateInput: Locator;
  private cityInput: Locator;
  private zipcodeInput: Locator;
  private mobileNumberInput: Locator;

  private createAccountButton: Locator;
  private accountCreatedText: Locator;
  private accountDeletedText: Locator;
  private continueButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.enterAccountInfoText = page.getByText('Enter Account Information');
    this.titleMrRadio = page.locator('#id_gender1');
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.daysDropdown = page.locator('#days');
    this.monthsDropdown = page.locator('#months');
    this.yearsDropdown = page.locator('#years');

    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');

    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.address1Input = page.locator('#address1');
    this.address2Input = page.locator('#address2');
    this.countryDropdown = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');

    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedText = page.locator('h2[data-qa="account-created"]');
    this.accountDeletedText = page.locator('h2[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async verifyEnterAccountInformationVisible() {
    await expect(this.enterAccountInfoText).toBeVisible();
  }

  async fillBasicDetails(name: string, email: string, password: string) {
    await this.titleMrRadio.check();
    await expect(this.nameInput).toHaveValue(name);
    await expect(this.emailInput).toHaveValue(email);
    await this.passwordInput.fill(password);
    await this.daysDropdown.selectOption('10');
    await this.monthsDropdown.selectOption('5');
    await this.yearsDropdown.selectOption('1998');
  }

  async selectNewsletter() {
    await this.newsletterCheckbox.check();
  }

  async selectSpecialOffers() {
    await this.specialOffersCheckbox.check();
  }

  async fillAddressDetails() {
    await this.firstNameInput.fill('Test');
    await this.lastNameInput.fill('User');
    await this.companyInput.fill('QA Company');
    await this.address1Input.fill('123 Main Street');
    await this.address2Input.fill('Apartment 4B');
    await this.countryDropdown.selectOption('India');
    await this.stateInput.fill('Telangana');
    await this.cityInput.fill('Hyderabad');
    await this.zipcodeInput.fill('500001');
    await this.mobileNumberInput.fill('9876543210');
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }

  async verifyAccountCreated() {
    await expect(this.accountCreatedText).toBeVisible();
  }

  async clickContinueButton() {
    await this.continueButton.click();
  }

  async verifyAccountDeleted() {
    await expect(this.accountDeletedText).toBeVisible();
  }
}