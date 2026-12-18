import { BasePage } from '../../base.page';

export default class BookingPage extends BasePage {
  readonly txt_contactName = this.page.locator("input[placeholder='Như trên CCCD / hộ chiếu']").first();
  readonly txt_contactPhone = this.page.locator("input[type='tel']").first();
  readonly txt_contactEmail = this.page.locator("input[type='email']").first();
  readonly txt_contactAddress = this.page.locator("input[placeholder='Tỉnh/Thành phố...']").first();
  readonly lbl_stepError = this.page.locator("div.bg-red-50").first();

  readonly btn_openPromo = this.page.getByRole('button', { name: /Thêm mã giảm giá|Áp dụng mã|Chọn hoặc nhập mã|Mã giảm giá/i }).first();
  readonly btn_primaryCta = this.page.locator('button').filter({ hasText: /Nhập thông tin|Đặt ngay|THANH TOÁN NGAY/i }).first();
  readonly pnl_summary = this.page.locator("div.rounded-2xl:has-text('Tóm tắt chuyến đi')").first();
  readonly chk_terms = this.page.locator("input[type='checkbox']").first();

  readonly txt_passenger1Name = this.page.locator("input[placeholder='Như trên CCCD / hộ chiếu']").nth(1);
  readonly cbb_passenger1Gender = this.page.locator("select").filter({ hasText: 'Chọn' }).first();
  readonly btn_passenger1Dob = this.page.locator('#dob-adult-0');
  readonly txt_promoInput = this.page.locator("input[placeholder='Thêm mã giảm giá']");
  readonly btn_applyPromo = this.page.getByRole('button', { name: 'SỬ DỤNG', exact: true });

  async openBooking(tourId: number, scheduleId?: number) {
    const q = scheduleId ? `?scheduleId=${scheduleId}` : '';
    await super.open(`/book/${tourId}${q}`, 'user');
  }
}
