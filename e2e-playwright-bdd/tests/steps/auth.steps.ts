import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/fixtures';
import { requireEnv } from '../common/commons';

Given('user is on the user login page', async ({ app }) => {
  await app.loginPage.openUserLogin();
});

When('user logs in as {string}', async ({ app }, role: string) => {
  await app.loginPage.login(requireEnv(`USERNAME_${role}`), requireEnv(`PASSWORD_${role}`));
});

When('user submits login email {string} and password {string}', async ({ app }, email: string, password: string) => {
  await app.loginPage.login(email, password);
});

Then('user should be redirected away from login page', async ({ page }) => {
  await expect(page).not.toHaveURL(/\/login/);
});

Then('admin dashboard should be visible', async ({ page }) => {
  await expect(page.locator('aside')).toBeVisible();
});

Then('user should remain on the login page with error', async ({ app, page }) => {
  await expect(app.loginPage.err_login).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
});
