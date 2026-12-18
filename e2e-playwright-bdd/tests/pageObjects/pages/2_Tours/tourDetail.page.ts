import { BasePage } from '../../base.page';

export default class TourDetailPage extends BasePage {
  readonly lbl_reviewsHeading = this.page.getByRole('heading', { name: 'Đánh giá tour' });
  readonly lbl_priceSummary = this.page.locator("aside p:has-text('Giá từ:')");
  readonly btn_chooseSchedule = this.page.getByRole('button', { name: /Chọn ngày khởi hành/i });
  readonly lnk_bookNow = this.page.getByRole('link', { name: 'Đặt ngay' });

  readonly monthButton = (monthLabel: string) =>
    this.page.getByRole('button', { name: monthLabel, exact: true });

  readonly reviewCards = () =>
    this.page.locator("section:has(h2:has-text('Đánh giá tour')) div.rounded-xl.border");

  async openTour(tourId: number) {
    await super.open(`/tours/${tourId}`, 'user');
  }
}
