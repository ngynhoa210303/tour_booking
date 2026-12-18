import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/fixtures';

Given('user opens the homepage', async ({ app }) => {
  await app.homePage.open();
  await app.homePage.waitForPageLoad();
});

Then('homepage should display featured tours section', async ({ app }) => {
  await expect(app.homePage.lbl_featuredHeading).toBeVisible();
  expect(await app.homePage.featuredCards().count()).toBeGreaterThan(0);
});

Then('homepage should display all 4 favorite destination region tabs', async ({ app }) => {
  await expect(app.homePage.lbl_favoriteDestHeading).toBeVisible();
  for (const label of ['Miền Bắc', 'Miền Trung', 'Miền Đông Nam Bộ', 'Miền Tây Nam Bộ']) {
    const tab = app.homePage.regionTab(label);
    await expect(tab).toBeVisible();
    await tab.click();
    expect(await app.homePage.favoriteDestinationCards().count()).toBeGreaterThan(0);
  }
});

Given('user is on the tours explore page', async ({ app }) => {
  await app.toursPage.open();
  await app.toursPage.waitForPageLoad();
});

When('user filters tours with keyword {string} and duration {string}', async ({ app }, keyword: string, duration: string) => {
  await app.toursPage.filterTours({ keyword, durationValue: duration });
});

Then('filtered tour results should include {string}', async ({ app, page }, keyword: string) => {
  await expect(page.locator('body')).toContainText(keyword);
  expect(await app.toursPage.lnk_tourDetailCards.count()).toBeGreaterThan(0);
});

Given('user opens the first active tour detail page', async ({ app }) => {
  await app.toursPage.open();
  await app.toursPage.lnk_tourDetailCards.first().click();
  await app.tourDetailPage.waitForPageLoad();
});

When('user opens the tour schedule calendar', async ({ app }) => {
  await app.tourDetailPage.btn_chooseSchedule.click();
});

Then('tour detail calendar should have departure months from 12\\/2026 to 4\\/2027', async ({ app }) => {
  await expect(app.tourDetailPage.monthButton('12/2026')).toBeVisible();
  await expect(app.tourDetailPage.monthButton('4/2027')).toBeVisible();
});

Then('tour detail page should display real customer reviews', async ({ app }) => {
  await app.tourDetailPage.lbl_reviewsHeading.scrollIntoViewIfNeeded();
  await expect(app.tourDetailPage.lbl_reviewsHeading).toBeVisible();
  await expect(app.tourDetailPage.reviewCards().first()).toBeVisible();
});
