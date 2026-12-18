import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixtures/fixtures';
import { requireEnv } from '../common/commons';

/**
 * STEP DÙNG CHUNG cho mọi feature (đăng nhập nhanh, toast, click nút...).
 * ⚠️ Mỗi câu step chỉ được định nghĩa 1 lần trong toàn project.
 */

// VD: Given user is logged in as "ADMIN"  -> đọc USERNAME_ADMIN / PASSWORD_ADMIN từ .env
Given('user is logged in as {string}', async ({ app }, role: string) => {
  await app.loginPage.open();
  await app.loginPage.login(requireEnv(`USERNAME_${role}`), requireEnv(`PASSWORD_${role}`));
  await app.loginPage.selectDatabase(process.env.APP_DB);
  await expect(app.loginPage.txt_password).toBeHidden();
});

When('user clicks the {string} button', async ({ app }, name: string) => {
  await app.homePage.clickButton(name);
});

Then('the system shows toast message {string}', async ({ app }, message: string) => {
  await expect(app.homePage.toast_message).toContainText(message);
});
