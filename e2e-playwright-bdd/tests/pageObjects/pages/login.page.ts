import { BasePage } from '../base.page';

export default class LoginPage extends BasePage {
  readonly txt_email = this.page.locator('#email');
  readonly txt_password = this.page.locator('#password');
  readonly btn_login = this.page.getByRole('button', { name: 'Đăng nhập', exact: true });
  readonly err_login = this.page.locator('div.bg-red-50, p.bg-red-50').first();

  async waitForHydration() {
    await this.txt_email.waitFor({ state: 'visible' });
    await this.page.waitForFunction(() => {
      const el = document.querySelector('#email');
      return el && Object.keys(el).some((k) => k.startsWith('__reactProps') || k.startsWith('__reactFiber'));
    });
  }

  async openUserLogin() {
    await super.open('/login', 'user');
    await this.waitForHydration();
  }

  async openAdminLogin() {
    await super.open('/login', 'admin');
    await this.waitForHydration();
  }

  async login(email: string, password: string) {
    await this.txt_email.fill(email);
    await this.txt_password.fill(password);
    await this.btn_login.click();
  }
}
