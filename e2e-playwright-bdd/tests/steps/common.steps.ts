import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/fixtures';
import { requireEnv } from '../common/commons';

/**
 * Step dùng chung toàn hệ thống Tour Booking (User & Admin).
 */
Given('user is logged in as {string} on Admin portal', async ({ app, page }, role: string) => {
  await app.loginPage.openAdminLogin();
  await app.loginPage.login(requireEnv(`USERNAME_${role}`), requireEnv(`PASSWORD_${role}`));
  await expect(page).not.toHaveURL(/\/login/);
});

When('user clicks the {string} button', async ({ app }, name: string) => {
  await app.homePage.clickButton(name);
});

Then('the system shows toast message {string}', async ({ app }, message: string) => {
  await expect(app.homePage.toast_message).toContainText(message);
});
