import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/fixtures';
import { getFirstActiveTourWithSchedule } from '../../db/queries/tourBooking.query';

Given('user opens the booking page for the first active tour schedule', async ({ app }) => {
  const tour = await getFirstActiveTourWithSchedule();
  expect(tour).not.toBeNull();
  await app.bookingPage.openBooking(tour!.id, tour!.scheduleId);
  await app.bookingPage.waitForPageLoad();
  await expect(app.bookingPage.txt_contactName).toBeVisible();
});

When('user clicks continue on booking step 1 without contact info', async ({ app }) => {
  await app.bookingPage.btn_primaryCta.click();
});

Then('booking page should show contact validation error', async ({ app }) => {
  await expect(app.bookingPage.lbl_stepError).toBeVisible();
});

When('user fills valid contact details on booking step 1', async ({ app, page }) => {
  await app.bookingPage.txt_contactName.fill('Nguyễn Thị Hoa');
  await app.bookingPage.txt_contactPhone.fill('0986543210');
  await app.bookingPage.txt_contactEmail.fill('hoant5250054@utc.edu.vn');
  await app.bookingPage.txt_contactAddress.fill('Hà Nội');

  if (await app.bookingPage.txt_passenger1Name.isVisible().catch(() => false)) {
    await app.bookingPage.txt_passenger1Name.fill('Nguyễn Thị Hoa');
    await app.bookingPage.cbb_passenger1Gender.selectOption('Nữ');
    if (await app.bookingPage.btn_passenger1Dob.isVisible().catch(() => false)) {
      await app.bookingPage.btn_passenger1Dob.click();
      await page.getByRole('button', { name: '1998', exact: true }).click();
      await page.getByRole('button', { name: 'Th5', exact: true }).click();
      await page.getByRole('button', { name: '15', exact: true }).click();
    }
  }
});

When('user applies promo code {string} on booking summary', async ({ app }, code: string) => {
  await app.bookingPage.btn_openPromo.click();
  await expect(app.bookingPage.txt_promoInput).toBeVisible();
  await app.bookingPage.txt_promoInput.fill(code);
  await app.bookingPage.btn_applyPromo.click();
});

Then('promo discount row should be visible on booking summary', async ({ app }) => {
  await expect(app.bookingPage.pnl_summary).toContainText('GIAM10', { timeout: 10_000 });
});
