import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/fixtures';
import { readExcel } from '../../support/excelHelper';
import { compareByKey, printCompareReport } from '../../support/compareHelper';
import { genCode, genName } from '../../support/dataFactory';
import type { SampleRow } from '../../pageObjects/pages/2_Sample/sample.page';

/** Map cột Excel -> field (thêm alias nếu file Excel dùng tên cột khác) */
const SAMPLE_COLUMNS = {
  code: ['Mã', 'code'],
  name: ['Tên', 'name'],
  status: ['Trạng thái', 'status'],
};
const readSampleExcel = (file: string) =>
  readExcel<SampleRow>(file, SAMPLE_COLUMNS, { defaults: { status: 'Hoạt động' }, requiredKey: 'code' });

// Lưu dữ liệu giữa các step trong CÙNG 1 scenario
let createdData: Partial<SampleRow> = {};

// ====================== GIVEN ======================
Given('user is on the sample page', async ({ app }) => {
  await app.samplePage.open();
  await app.samplePage.waitForPageLoad();
});

// ====================== WHEN =======================
// 1) Dữ liệu từ DataTable trong feature
When('user creates sample with data:', async ({ app }, dataTable: any) => {
  for (const row of dataTable.hashes()) {
    createdData = { code: row.code, name: row.name, status: row.status };
    await app.samplePage.create(createdData);
  }
});

// 2) Dữ liệu sinh ngẫu nhiên
When('user creates a random sample', async ({ app }) => {
  createdData = { code: genCode('SAMPLE'), name: genName(), status: 'Hoạt động' };
  await app.samplePage.create(createdData);
});

// 3) Dữ liệu từ Excel - tạo toàn bộ
When('user creates samples from excel file {string}', async ({ app }, file: string) => {
  const rows = readSampleExcel(file);
  for (const [i, row] of rows.entries()) {
    console.log(`[${i + 1}/${rows.length}] Tạo: ${row.code} - ${row.name}`);
    await app.samplePage.create(row);
  }
});

// 4) Đối soát Web vs Excel (chỉ log, không sửa)
When('user compares samples on page with excel file {string}', async ({ app }, file: string) => {
  const result = compareByKey(readSampleExcel(file), await app.samplePage.getAllRows(), 'code', ['name', 'status']);
  printCompareReport('ĐỐI SOÁT: WEB vs EXCEL', result, 'code');
});

// 5) Chỉ thêm những bản ghi còn THIẾU
When('user creates only missing samples from excel file {string}', async ({ app }, file: string) => {
  const { missingOnWeb } = compareByKey(readSampleExcel(file), await app.samplePage.getAllRows(), 'code', ['name', 'status']);
  console.log(`-> Thiếu ${missingOnWeb.length} bản ghi, bắt đầu thêm mới...`);
  for (const row of missingOnWeb) {
    await app.samplePage.create(row);
  }
});

// 6) Sửa những bản ghi LỆCH THUỘC TÍNH cho giống Excel
When('user updates mismatched samples to match excel file {string}', async ({ app }, file: string) => {
  const { mismatched } = compareByKey(readSampleExcel(file), await app.samplePage.getAllRows(), 'code', ['name', 'status']);
  console.log(`-> Lệch ${mismatched.length} bản ghi, bắt đầu chỉnh sửa...`);
  for (const m of mismatched) {
    console.log(`   Sửa ${m.expected.code}: ${m.diffs.join(' ; ')}`);
    await app.samplePage.edit(m.expected.code, { name: m.expected.name, status: m.expected.status });
  }
});

// ====================== THEN =======================
Then('the created sample should be displayed in the table', async ({ app }) => {
  await app.samplePage.search(createdData.code!);
  await expect(app.samplePage.rowByCode(createdData.code!)).toBeVisible();
});

Then('the field {string} should show error {string}', async ({ app }, field: string, message: string) => {
  await expect(app.samplePage.form.getErrorMsgByLabel(field)).toHaveText(message);
});
