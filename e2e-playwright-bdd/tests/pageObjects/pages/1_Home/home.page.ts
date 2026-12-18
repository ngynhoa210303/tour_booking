import { BasePage } from '../../base.page';

export default class HomePage extends BasePage {
  readonly lbl_featuredHeading = this.page.getByRole('heading', { name: /Tour\s*nổi bật/i });
  readonly lbl_favoriteDestHeading = this.page.getByRole('heading', { name: /ĐIỂM ĐẾN YÊU THÍCH/i });
  readonly txt_heroKeyword = this.page.locator("input[aria-label='Điểm đến hoặc từ khóa tìm kiếm']");

  readonly regionTab = (label: string) =>
    this.page.getByRole('button', { name: label, exact: true });

  readonly featuredCards = () =>
    this.page.locator(".featured-tours-scroll a[href^='/tours/']");

  readonly favoriteDestinationCards = () =>
    this.page.locator("a[href^='/favorites/']");

  async open() {
    await super.open('/', 'user');
  }
}
