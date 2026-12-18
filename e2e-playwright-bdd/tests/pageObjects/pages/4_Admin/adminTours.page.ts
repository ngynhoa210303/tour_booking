import { BasePage } from '../../base.page';

export interface AdminTourExcelRow {
  name: string;
  durationDays: string;
  basePrice: string;
  status: string;
}

export default class AdminToursPage extends BasePage {
  readonly txt_search = this.page.locator("input[placeholder='Tìm kiếm tour...']");
  readonly btn_search = this.page.locator("form button[type='submit']:has-text('Tìm')");
  readonly tbl_rows = this.page.locator('table tbody tr');
  readonly btn_hardDeleteAny = this.page.locator("button[aria-label='Xóa cứng'], button:has-text('Xóa cứng')");
  readonly btn_trashDeleteAny = this.page.locator("button[aria-label='Xóa tour']");
  readonly cbb_pageSize = this.page.locator("select").last();

  async open() {
    await super.open('/tours', 'admin');
  }

  async setMaxPageSize() {
    if (await this.cbb_pageSize.isVisible().catch(() => false)) {
      await this.cbb_pageSize.selectOption('50').catch(() => {});
      await this.page.waitForTimeout(500);
    }
  }

  async getAllRows(): Promise<AdminTourExcelRow[]> {
    await this.tbl_rows.first().waitFor({ state: 'visible' });
    await this.setMaxPageSize();
    const out: AdminTourExcelRow[] = [];
    const cnt = await this.tbl_rows.count();
    for (let i = 0; i < cnt; i++) {
      const cells = await this.tbl_rows.nth(i).locator('td').allInnerTexts();
      if (cells.length < 4) continue;
      out.push({
        name: cells[0].trim(),
        durationDays: '',
        basePrice: cells[2].replace(/[^\d]/g, ''),
        status: cells[3].includes('Hiển thị') ? 'Hiển thị' : 'Đang ẩn',
      });
    }
    return out;
  }
}
