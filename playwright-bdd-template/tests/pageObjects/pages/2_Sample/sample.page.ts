import { expect } from '@playwright/test';
import { BasePage } from '../../base.page';
import AddSamplePopup from '../../components/sampleComponents/addSamplePopup';
import SampleFormComponent from '../../components/sampleComponents/sampleFormComponent';

/** Dữ liệu 1 dòng trên bảng (dùng cho đối soát với Excel) */
export interface SampleRow {
  stt: string;
  code: string;
  name: string;
  status: string;
}

/**
 * TRANG MẪU dạng "Danh mục": bảng dữ liệu + nút Thêm + icon Sửa/Xóa trên từng dòng.
 * Copy file này khi làm màn hình mới, đổi URL + locator + cột bảng.
 */
export default class SamplePage extends BasePage {
  // ===== Locators =====
  readonly btn_add = this.page.locator("//button[@aria-label='Thêm mới']");
  readonly txt_search = this.page.locator("//input[@placeholder='Tìm kiếm']");
  readonly tbl_rows = this.page.locator('table tbody tr');
  readonly btn_nextPage = this.page.locator('button.p-paginator-next');
  readonly cbb_rowsPerPage = this.page.locator('.p-paginator-rpp-options');

  readonly rowByCode = (code: string) =>
    this.tbl_rows.filter({ has: this.page.locator('td', { hasText: new RegExp(`^\\s*${code}\\s*$`) }) }).first();

  // ===== Components =====
  get addPopup() { return new AddSamplePopup(this.page); }
  get form() { return new SampleFormComponent(this.page); }

  // ===== Actions =====
  async open() {
    await super.open('/config/sample-category/');
  }

  async search(keyword: string) {
    await this.txt_search.fill(keyword);
    await this.page.keyboard.press('Enter');
  }

  /** Thêm mới 1 bản ghi và chờ toast thành công */
  async create(data: Partial<SampleRow>) {
    await this.btn_add.click();
    await this.addPopup.fillForm(data);
    await this.form.btn_yes.click();
    await expect(this.toast_message).toContainText('thành công');
  }

  /** Tìm dòng theo mã -> click icon Sửa -> cập nhật -> submit */
  async edit(code: string, data: Partial<SampleRow>) {
    const row = this.rowByCode(code);
    await row.locator("span[data-pr-tooltip='Chỉnh sửa'], img[alt='edit']").first().click();
    await this.addPopup.fillForm(data);
    await this.form.btn_yes.click();
    await expect(this.toast_message).toContainText('thành công');
  }

  /**
   * Thu thập TOÀN BỘ dữ liệu bảng qua mọi trang (phục vụ so sánh với Excel).
   * Thứ tự cột: STT | Mã | Tên | Trạng thái  -> chỉnh lại index nếu bảng khác.
   */
  async getAllRows(): Promise<SampleRow[]> {
    const result: SampleRow[] = [];
    await this.tbl_rows.first().waitFor({ state: 'visible' });

    // Tăng số dòng/trang để giảm số lần chuyển trang (nếu có)
    if (await this.cbb_rowsPerPage.isVisible().catch(() => false)) {
      await this.cbb_rowsPerPage.click();
      await this.page.locator("li[role='option']").last().click();
      await this.page.waitForTimeout(500);
    }

    while (true) {
      const count = await this.tbl_rows.count();
      for (let i = 0; i < count; i++) {
        const cells = await this.tbl_rows.nth(i).locator('td').allInnerTexts();
        if (cells.length < 4) continue; // dòng "Không có dữ liệu"
        result.push({
          stt: cells[0].trim(),
          code: cells[1].trim(),
          name: cells[2].trim(),
          status: cells[3].trim(),
        });
      }
      const hasNext = (await this.btn_nextPage.count()) > 0 && (await this.btn_nextPage.isEnabled());
      if (!hasNext) break;
      await this.btn_nextPage.click();
      await this.page.waitForTimeout(500);
    }
    return result;
  }
}
