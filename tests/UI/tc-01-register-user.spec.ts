import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { SignupPage } from '../../pages/SignupPage';

test('Test Case 1: Register User', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const signupPage = new SignupPage(page);

  const name = 'Test User';
  const email = `testuser${Date.now()}@example.com`;
  const password = process.env.PASSWORD as string;

  await homePage.navigateToHomePage();
  await homePage.verifyHomePageIsVisible();
  await homePage.clickSignUpLogin();

  await loginPage.verifyNewUserSignupVisible();
  await loginPage.enterName(name);
  await loginPage.enterEmail(email);
  await loginPage.clickSignupButton();

  await signupPage.verifyEnterAccountInformationVisible();
  await signupPage.fillBasicDetails(name, email, password);
  await signupPage.selectNewsletter();
  await signupPage.selectSpecialOffers();
  await signupPage.fillAddressDetails();
  await signupPage.clickCreateAccount();
  await signupPage.verifyAccountCreated();
  await signupPage.clickContinueButton();

  await homePage.verifyLoggedIn(name);
  await homePage.clickDeleteAccount();

  await signupPage.verifyAccountDeleted();
  await signupPage.clickContinueButton();
});