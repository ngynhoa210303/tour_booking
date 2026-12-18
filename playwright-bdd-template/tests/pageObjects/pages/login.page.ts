import { BasePage } from '../base.page';

export default class LoginPage extends BasePage {
  readonly txt_username = this.page.locator("//input[@type='text' or @name='username']").first();
  readonly txt_password = this.page.locator("//input[@type='password']");
  readonly cbb_database = this.page.getByRole('button', { name: 'Chọn cơ sở dữ liệu' });
  readonly txt_searchDatabase = this.page.getByRole('textbox', { name: 'Tìm kiếm' });
  readonly btn_login = this.page.locator("//button[@type='submit']");
  readonly err_login = this.page.locator("//small[contains(@class,'error-text')]");

  async open() {
    await super.open('/login/');
  }

  async login(username: string, password: string) {
    await this.txt_username.fill(username);
    await this.txt_password.fill(password);
    await this.btn_login.click();
  }

  /** Bỏ qua nếu hệ thống không có dropdown chọn CSDL */
  async selectDatabase(database?: string) {
    if (!database) return;
    await this.cbb_database.click();
    await this.txt_searchDatabase.fill(database);
    await this.page.getByRole('option', { name: database, exact: true }).click();
  }
}
