import { BasePageComponent } from '../base.pageComponent';

/**
 * Thanh menu điều hướng chính (dùng chung mọi trang -> gắn vào BasePage.navBar)
 */
export default class NavBar extends BasePageComponent {
  readonly menuItem = (name: string) =>
    this.page.locator(`//nav//*[normalize-space(text())='${name}']`).first();

  /** Mở menu cha rồi click menu con. VD: goTo('Cấu hình', 'Đơn vị') */
  async goTo(parentMenu: string, childMenu?: string) {
    await this.menuItem(parentMenu).click();
    if (childMenu) {
      await this.page.getByText(childMenu, { exact: true }).first().click();
    }
  }
}
