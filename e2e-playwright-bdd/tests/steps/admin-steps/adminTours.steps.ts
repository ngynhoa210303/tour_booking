import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/fixtures';
import { readExcel } from '../../support/excelHelper';
import { compareByKey, printCompareReport, type CompareResult } from '../../support/compareHelper';
import type { AdminTourExcelRow } from '../../pageObjects/pages/4_Admin/adminTours.page';

let compareResult: CompareResult<AdminTourExcelRow> | null = null;

Given('admin navigates to the tours management page', async ({ app }) => {
  await app.adminToursPage.open();
  await app.adminToursPage.waitForPageLoad();
});

Then('admin tours table should display tours without hard delete or trash delete buttons', async ({ app }) => {
  await expect(app.adminToursPage.tbl_rows.first()).toBeVisible();
  expect(await app.adminToursPage.btn_hardDeleteAny.count()).toBe(0);
  expect(await app.adminToursPage.btn_trashDeleteAny.count()).toBe(0);
});

When('admin compares tour names on page with excel file {string}', async ({ app }, excelPath: string) => {
  const rawExpected = await readExcel<AdminTourExcelRow>(excelPath, {
    name: ['Tên tour', 'name'],
    durationDays: ['Thời lượng', 'durationDays'],
    basePrice: ['Giá cơ bản', 'basePrice'],
    status: ['Trạng thái', 'status'],
  });
  const expected = rawExpected.map((r) => ({
    ...r,
    basePrice: r.basePrice ? String(Math.round(Number(String(r.basePrice).replace(/[^\d.]/g, '')))) : '',
  }));
  const actual = await app.adminToursPage.getAllRows();
  compareResult = compareByKey(expected, actual, 'name', ['status', 'basePrice']);
  printCompareReport('ĐỐI SOÁT TOUR TRÊN ADMIN WEB VỚI EXCEL CHUẨN', compareResult, 'name');
});

Then('all expected tours from excel should exist on Admin web table', async () => {
  expect(compareResult).not.toBeNull();
  expect(compareResult!.missingOnWeb).toEqual([]);
  expect(compareResult!.mismatched).toEqual([]);
});
