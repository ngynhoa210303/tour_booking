import { BasePage } from '../../base.page';

export default class AdminReviewsPage extends BasePage {
  readonly txt_search = this.page.locator("input[placeholder*='Tìm theo tên tour']");
  readonly btn_search = this.page.getByRole('button', { name: 'Tìm kiếm' });
  readonly cbb_rating = this.page.locator('select').nth(0);
  readonly cbb_visibility = this.page.locator('select').nth(1);
  readonly tbl_rows = this.page.locator('table tbody tr');
  readonly lbl_modalTitle = this.page.locator('h3:has-text("Chi tiết đánh giá")');
  readonly btn_modalClose = this.page.locator("button[aria-label='Đóng']");

  readonly btn_viewDetailAt = (rowIdx = 0) =>
    this.tbl_rows.nth(rowIdx).locator("button[aria-label='Xem chi tiết bình luận']");

  readonly btn_hideAt = (rowIdx = 0) =>
    this.tbl_rows.nth(rowIdx).locator("button[aria-label='Ẩn đánh giá']");

  readonly btn_showAt = (rowIdx = 0) =>
    this.tbl_rows.nth(rowIdx).locator("button[aria-label='Hiển thị đánh giá']");

  readonly lnk_tourAt = (rowIdx = 0) =>
    this.tbl_rows.nth(rowIdx).locator("a[href^='/tours/']");

  async open() {
    await super.open('/reviews', 'admin');
  }
}
