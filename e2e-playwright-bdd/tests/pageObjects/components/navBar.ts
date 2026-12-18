import { BasePageComponent } from '../base.pageComponent';

export default class NavBar extends BasePageComponent {
  readonly adminLink = (href: string) =>
    this.page.locator(`aside a[href='${href}']`).first();

  async gotoAdminModule(href: string) {
    await this.adminLink(href).click();
  }
}
