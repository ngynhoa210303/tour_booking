import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/fixtures';

Given('user is on the login page', async ({ app }) => {
  await app.loginPage.open();
});

When('user logs in with username {string} and password {string}', async ({ app }, username: string, password: string) => {
  await app.loginPage.login(username, password);
});

Then('user should see login error {string}', async ({ app }, message: string) => {
  await expect(app.loginPage.err_login).toContainText(message);
});

Then('user should remain on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/\/login/);
});
