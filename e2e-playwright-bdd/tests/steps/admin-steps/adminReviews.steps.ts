import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/fixtures';
import { getReviewVisibility } from '../../db/queries/tourBooking.query';

let targetReviewId = 0;
let targetTourId = 0;
let initialVisibleCount = 0;

Given('admin navigates to the reviews management page', async ({ app }) => {
  await app.adminReviewsPage.open();
  await app.adminReviewsPage.waitForPageLoad();
  await expect(app.adminReviewsPage.tbl_rows.first()).toBeVisible();
});

When('admin clicks the view detail comment icon on the first review row', async ({ app }) => {
  await app.adminReviewsPage.btn_viewDetailAt(0).click();
});

Then('review detail modal should display full comment content', async ({ app, page }) => {
  await expect(app.adminReviewsPage.lbl_modalTitle).toBeVisible();
  await expect(page.locator('text=Nội dung bình luận')).toBeVisible();
});

When('admin closes the review detail modal', async ({ app }) => {
  await app.adminReviewsPage.btn_modalClose.click();
});

Then('review detail modal should be hidden', async ({ app }) => {
  await expect(app.adminReviewsPage.lbl_modalTitle).toBeHidden();
});

When('admin hides the first review and remembers its tour', async ({ app, request }) => {
  const firstRow = app.adminReviewsPage.tbl_rows.first();
  const idText = (await firstRow.locator('td').first().innerText()).replace(/[^\d]/g, '');
  targetReviewId = Number(idText);

  const href = await app.adminReviewsPage.lnk_tourAt(0).getAttribute('href');
  const m = href?.match(/\/tours\/(\d+)/);
  targetTourId = m ? Number(m[1]) : 0;
  expect(targetTourId).toBeGreaterThan(0);

  const apiUrl = process.env.API_URL || 'http://localhost:4000';
  const beforeRes = await request.get(`${apiUrl}/tours/${targetTourId}/reviews`);
  const beforeJson = await beforeRes.json();
  initialVisibleCount = Number(beforeJson?.totalReviews ?? 0);

  await app.adminReviewsPage.btn_hideAt(0).click();
  await expect(app.adminReviewsPage.toast_message).toBeVisible({ timeout: 10_000 });
});

Then('the hidden review should show status {string} in Admin table', async ({ app }, expectedStatus: string) => {
  const row = app.adminReviewsPage.tbl_rows.filter({ hasText: `#${targetReviewId}` }).first();
  await expect(row).toContainText(expectedStatus);
  expect(await getReviewVisibility(targetReviewId)).toBe(false);
});

Then('hidden review count for that tour decreases on user portal', async ({ app, request }) => {
  const apiUrl = process.env.API_URL || 'http://localhost:4000';
  const afterRes = await request.get(`${apiUrl}/tours/${targetTourId}/reviews`);
  const afterJson = await afterRes.json();
  const afterCount = Number(afterJson?.totalReviews ?? 0);
  expect(afterCount).toBe(Math.max(0, initialVisibleCount - 1));

  await app.tourDetailPage.openTour(targetTourId);
  await expect(app.tourDetailPage.lbl_reviewsHeading).toBeVisible();
});

When('admin restores visibility for that review', async ({ app }) => {
  await app.adminReviewsPage.open();
  await app.adminReviewsPage.waitForPageLoad();
  const row = app.adminReviewsPage.tbl_rows.filter({ hasText: `#${targetReviewId}` }).first();
  await expect(row).toBeVisible();
  await row.locator("button[aria-label='Hiển thị đánh giá']").click();
  await expect(app.adminReviewsPage.toast_message).toBeVisible({ timeout: 10_000 });
});

Then('the restored review should show status {string} in Admin table', async ({ app }, expectedStatus: string) => {
  const row = app.adminReviewsPage.tbl_rows.filter({ hasText: `#${targetReviewId}` }).first();
  await expect(row).toContainText(expectedStatus);
  expect(await getReviewVisibility(targetReviewId)).toBe(true);
});
