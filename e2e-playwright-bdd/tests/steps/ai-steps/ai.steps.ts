import { expect } from '@playwright/test';
import { When, Then } from '../../fixtures/fixtures';

When('user opens the AI assistant widget and asks {string}', async ({ app }, question: string) => {
  await app.aiChat.openChat();
  await app.aiChat.ask(question);
});

Then('AI assistant should reply mentioning {string}', async ({ page }, expectedText: string) => {
  const widget = page.locator('div.fixed.right-4.bottom-4');
  await expect(widget).toContainText(expectedText, { timeout: 25_000 });
});

Then('AI assistant should return at least 1 tour suggestion card', async ({ app }) => {
  await expect(app.aiChat.lnk_suggestedTours.first()).toBeVisible({ timeout: 25_000 });
  expect(await app.aiChat.lnk_suggestedTours.count()).toBeGreaterThan(0);
});
