import { BasePage } from '../../base.page';

export default class ToursPage extends BasePage {
  readonly txt_search = this.page.locator("input[name='q']");
  readonly cbb_duration = this.page.locator("select[name='duration']");
  readonly cbb_sort = this.page.locator("select[name='sort']");
  readonly btn_apply = this.page.getByRole('button', { name: 'Áp dụng' });
  readonly lnk_tourDetailCards = this.page.locator("main a[href^='/tours/'], div a[href^='/tours/']");

  async open() {
    await super.open('/tours', 'user');
  }

  async filterTours(opts: { keyword?: string; durationValue?: string }) {
    if (opts.durationValue !== undefined) {
      await this.cbb_duration.selectOption(opts.durationValue);
    }
    if (opts.keyword !== undefined) {
      await this.txt_search.fill(opts.keyword);
    }
    await this.btn_apply.click();
  }
}
