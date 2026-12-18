import { BasePage } from '../../base.page';

export default class HomePage extends BasePage {
  readonly lbl_welcome = this.page.locator('header');

  async open() {
    await super.open('/trang-chu/');
  }
}
