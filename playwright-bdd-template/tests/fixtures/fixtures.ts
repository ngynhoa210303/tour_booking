import { test as base, createBdd } from 'playwright-bdd';
import { PageManager } from '../pageObjects/pageManager';

/**
 * Custom fixtures dùng chung cho mọi step.
 * Trong step chỉ cần destructure: async ({ app, page }) => { ... }
 *   - app : PageManager -> truy cập mọi Page Object (app.loginPage, app.samplePage...)
 *   - page: Playwright Page gốc (khi cần thao tác thấp cấp)
 */
type CustomFixtures = {
  app: PageManager;
};

export const test = base.extend<CustomFixtures>({
  app: async ({ page }, use) => {
    await use(new PageManager(page));
  },
});

// Mọi file steps PHẢI import Given/When/Then từ đây (không import từ playwright-bdd trực tiếp)
export const { Given, When, Then, Before, After } = createBdd(test);
